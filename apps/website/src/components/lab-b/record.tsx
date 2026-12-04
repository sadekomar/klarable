"use client";

import { useEffect, useRef, useState } from "react";
import { cornersFor, hash, unitPath } from "@/components/brand/wall.js";

export type MonthCourse = { month: string; days: string[] };

const H = 28; // course height in viewBox units; one unit = one working day
const J = H * 0.1;
const UW = H * 1.9;
const STEP = UW + J;
const TOP = 2;

/** Sample numbers for a kept day, the same on every render: a send time between 16:55 and 17:55 and a head count. */
function dayFacts(i: number, k: number) {
  const sent = 16 * 60 + 55 + Math.floor(hash(i, k, 11) * 61);
  const people = 18 + Math.floor(hash(i, k, 12) * 11);
  return { sent: `${String(Math.floor(sent / 60)).padStart(2, "0")}:${String(sent % 60).padStart(2, "0")}`, people };
}

type U = { x: number; y: number; d: string; label: string; sky: boolean; sent: string; people: number; row: number; col: number };

/**
 * Showpiece 4, the wall of days. One course per month of Tower B (bottom course March), one unit per working day.
 * Round 3: every finished month ends on one line at the right (its units are cut a little to fit, as a mason would),
 * odd courses start with a half-bat, and today's course uses the same units and joints as the rest. The month rail sits
 * inside the content edge. No crew in the wall. Hover, tap or arrow-key a day to read its report line.
 */
export function RecordWall({ courses, latest, dateShort }: { courses: MonthCourse[]; latest: string; dateShort: string }) {
  const n = courses.length;
  const maxDays = Math.max(...courses.map((c) => c.days.length));
  const W = maxDays * STEP + STEP / 2 - J; // every finished course ends here
  const VH = TOP + n * (H + J);
  const [rt, rb] = cornersFor(H);

  const units: U[] = [];
  const beds: { x: number; y: number; w: number; h: number }[] = [];
  const bats: string[] = [];
  courses.forEach((c, i) => {
    const y = TOP + (n - 1 - i) * (H + J);
    const odd = i % 2 === 1;
    const x0 = odd ? STEP / 2 : 0;
    const isTop = i === n - 1;
    const count = c.days.length;
    // A finished month is cut to the wall's width; today's course is laid in whole units and stops at today.
    const uw = isTop ? UW : (W - x0 - (count - 1) * J) / count;
    const end = isTop ? x0 + count * (uw + J) - J : W;
    beds.push({ x: 0, y, w: end, h: H + J });
    if (odd) bats.push(unitPath(0, y, x0 - J, H, rt, rb));
    c.days.forEach((label, k) => {
      const x = x0 + k * (uw + J);
      const sky = isTop && k === count - 1;
      const f = sky ? { sent: "17:42", people: 26 } : dayFacts(i, k);
      units.push({ x, y, d: unitPath(x, y, uw, H, rt, rb), label: `${label} ${c.month}`, sky, row: i, col: k, ...f });
    });
  });
  const sky = units.find((u) => u.sky)!;

  const box = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const [armed, setArmed] = useState(false);
  const [laid, setLaid] = useState(false);
  const [mine, setMine] = useState(false);
  const [focus, setFocus] = useState<string | null>(null);
  const [rove, setRove] = useState(sky.label); // the one day in the tab order

  // Lower today's unit once at 40% in view. Without JS, or with reduced motion, the wall is simply built.
  useEffect(() => {
    const el = box.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight * 0.6) return;
    setArmed(true);
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setLaid(true);
          io.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // If the reader sent the sample in Try it, today's Sky unit is theirs.
  useEffect(() => {
    try {
      setMine(window.sessionStorage.getItem("lb-sent") === "1");
    } catch {
      // storage blocked: the wall keeps its default caption
    }
    const on = (e: Event) => setMine(Boolean((e as CustomEvent<boolean>).detail));
    window.addEventListener("lb:sent", on);
    return () => window.removeEventListener("lb:sent", on);
  }, []);

  const pick = (e: React.PointerEvent<SVGSVGElement>) => {
    const t = (e.target as Element).closest("[data-day]");
    setFocus(t ? t.getAttribute("data-day") : null);
  };

  // Roving focus: arrows move along a course and between courses; Home and End jump to a course's ends.
  const onKey = (e: React.KeyboardEvent<SVGSVGElement>) => {
    const cur = units.find((u) => u.label === (focus ?? rove)) ?? sky;
    const inRow = (r: number) => units.filter((u) => u.row === r);
    let next: U | undefined;
    if (e.key === "ArrowLeft") next = inRow(cur.row)[cur.col - 1];
    else if (e.key === "ArrowRight") next = inRow(cur.row)[cur.col + 1];
    else if (e.key === "ArrowUp" || e.key === "ArrowDown") {
      const row = inRow(cur.row + (e.key === "ArrowUp" ? 1 : -1));
      next = row.length ? row.reduce((a, b) => (Math.abs(b.x - cur.x) < Math.abs(a.x - cur.x) ? b : a)) : undefined;
    } else if (e.key === "Home") next = inRow(cur.row)[0];
    else if (e.key === "End") next = inRow(cur.row).at(-1);
    else return;
    e.preventDefault();
    if (!next) return;
    setRove(next.label);
    setFocus(next.label);
    (svg.current?.querySelector(`[data-day="${next.label}"]`) as SVGElement | null)?.focus();
  };

  const fu = focus ? units.find((u) => u.label === focus) : undefined;
  const latestText = mine ? `Your sample report, ${dateShort}, sent 17:42` : latest;
  const caption = !fu || fu.sky ? latestText : `Tower B, ${fu.label}: sent ${fu.sent} by Eng. Hany, ${fu.people} on site`;
  const side = fu ? (fu.x > W * 0.72 ? "end" : fu.x < W * 0.12 ? "start" : "mid") : "mid";

  return (
    <div className="lb-wall" ref={box} data-armed={armed} data-laid={laid}>
      <div className="lb-rod" aria-hidden="true">
        {courses.map((c, i) => {
          const midY = TOP + (n - 1 - i) * (H + J) + H / 2;
          return (
            <span key={c.month} className="mark" style={{ top: `${(midY / VH) * 100}%` }}>
              {c.month}
            </span>
          );
        })}
      </div>
      <div className="lb-wall-run">
        <div className="lb-wall-box" style={{ "--ww": W, "--wh": VH } as React.CSSProperties}>
          <svg
            ref={svg}
            className="lb-wall-svg"
            viewBox={`0 0 ${W} ${VH}`}
            role="group"
            aria-label="Wall for Tower B, a sample project: one block for each working day since March, one row for each month. The newest block, the latest report, is light blue. Use the arrow keys to move between days."
            onPointerMove={(e) => e.pointerType === "mouse" && pick(e)}
            onPointerDown={pick}
            onPointerLeave={(e) => e.pointerType === "mouse" && setFocus(null)}
            onKeyDown={onKey}
          >
            {beds.map((b, i) => (
              <rect key={i} className="u-mortar" x={b.x} y={b.y} width={b.w} height={b.h} />
            ))}
            {bats.map((d, i) => (
              <path key={i} d={d} className="u-face1" />
            ))}
            {units.map((u) => (
              <path
                key={u.label}
                d={u.d}
                className={`lb-day ${u.sky ? "u-sky today" : "u-face1"}`}
                data-day={u.label}
                data-on={focus === u.label}
                tabIndex={rove === u.label ? 0 : -1}
                role="img"
                aria-label={`${u.label}: report sent ${u.sent} by Eng. Hany, ${u.people} on site${u.sky ? ", the latest" : ""}`}
                onFocus={() => {
                  setRove(u.label);
                  setFocus(u.label);
                }}
                onBlur={() => setFocus(null)}
              />
            ))}
          </svg>
          {fu && !fu.sky ? (
            <div
              className="lb-daycard"
              aria-hidden="true"
              data-side={side}
              style={{ left: `${((fu.x + UW / 2) / W) * 100}%`, top: `${(fu.y / VH) * 100}%` }}
            >
              <b>Tower B, {fu.label}</b>
              <span>
                Sent {fu.sent} by Eng. Hany · {fu.people} on site
              </span>
            </div>
          ) : null}
        </div>
      </div>
      <div className="lb-wall-meta">
        <span className="mono cap" aria-live="polite">
          {caption}
        </span>
        <span className="mono">Tower B, sample project. One block per working day. Hover or tap a day to see its report.</span>
      </div>
    </div>
  );
}
