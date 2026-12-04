"use client";

import { useEffect, useRef, useState } from "react";
import { cornersFor, hash, unitPath } from "@/components/brand/wall.js";
import { AwakeBlock } from "./crew";

export type MonthCourse = { month: string; days: string[] };

const H = 28; // course height in px at desktop; one unit = one working day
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

/**
 * Showpiece 4, the wall of days. One course per month of Tower B (bottom course June), one unit per working day.
 * Round 2: the wall sits inside the content width (scrolling sideways on phones), every sent day is one stone,
 * today is Sky, and there is no mason's line. Hover or tap a block to open that day's report card.
 */
export function RecordWall({ courses, latest, dateShort }: { courses: MonthCourse[]; latest: string; dateShort: string }) {
  const n = courses.length;
  const maxDays = Math.max(...courses.map((c) => c.days.length));
  const W = maxDays * STEP + STEP / 2;
  const VH = TOP + n * (H + J);
  const [rt, rb] = cornersFor(H);

  type U = { x: number; y: number; d: string; label: string; sky: boolean; sent: string; people: number };
  const units: U[] = [];
  const beds: { x: number; y: number; w: number; h: number }[] = [];
  const bats: string[] = []; // half-bats close the odd courses at the content edge (no day of their own)
  courses.forEach((c, i) => {
    const y = TOP + (n - 1 - i) * (H + J);
    const x0 = i % 2 ? STEP / 2 : 0;
    const last = c.days.length - 1;
    const isTop = i === n - 1;
    beds.push({ x: 0, y: isTop ? y + rt * H : y, w: x0 + c.days.length * STEP - J, h: isTop ? H + J - rt * H : H + J });
    if (x0 > 0) bats.push(unitPath(0, y, x0 - J, H, rt, rb));
    c.days.forEach((label, k) => {
      const x = x0 + k * STEP;
      const sky = isTop && k === last;
      const f = sky ? { sent: "17:42", people: 26 } : dayFacts(i, k);
      units.push({ x, y, d: unitPath(x, y, UW, H, rt, rb), label: `${label} ${c.month}`, sky, ...f });
    });
  });
  const sky = units.find((u) => u.sky)!;
  const crewX = sky.x + STEP;

  const box = useRef<HTMLDivElement>(null);
  const run = useRef<HTMLDivElement>(null);
  const [armed, setArmed] = useState(false);
  const [laid, setLaid] = useState(false);
  const [mine, setMine] = useState(false);
  const [focus, setFocus] = useState<string | null>(null);

  // Lower today's unit once at 40% in view. Without JS, or with reduced motion, the wall is simply built.
  useEffect(() => {
    const el = box.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight * 0.6) return; // already in view on load: leave it built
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

  // Phones: the wall scrolls sideways inside itself; start at today's end.
  useEffect(() => {
    const el = run.current;
    if (el) el.scrollLeft = el.scrollWidth;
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

  const latestText = mine ? `Your sample report, ${dateShort}, sent 17:42` : latest;
  const caption = !focus || focus === sky.label ? latestText : `${focus}, daily report kept`;
  const fu = focus ? units.find((u) => u.label === focus) : undefined;

  return (
    <div className="lb-wall" ref={box} data-armed={armed} data-laid={laid}>
      <div className="lb-rod" aria-hidden="true">
        <span className="timber" style={{ top: `${(TOP / VH) * 100}%` }} />
        {courses.map((c, i) => {
          const midY = TOP + (n - 1 - i) * (H + J) + H / 2; // the middle of the course
          return (
            <span key={c.month} className="mark" style={{ top: `${(midY / VH) * 100}%` }}>
              <span>{c.month}</span>
              <i />
            </span>
          );
        })}
      </div>
      <div className="lb-wall-run" ref={run}>
        <div className="lb-wall-box" style={{ "--ww": W, "--wh": VH } as React.CSSProperties}>
          <svg
            className="lb-wall-svg"
            viewBox={`0 0 ${W} ${VH}`}
            role="img"
            aria-label="Drawing of a wall for Tower B, a sample project: one block for each working day, one row for each month. The newest block, the latest report, is light blue."
            onPointerMove={(e) => e.pointerType === "mouse" && pick(e)}
            onPointerDown={pick}
            onPointerLeave={(e) => e.pointerType === "mouse" && setFocus(null)}
          >
            {beds.map((b, i) => (
              <rect key={i} className="u-mortar" x={b.x} y={b.y} width={b.w} height={b.h} />
            ))}
            {bats.map((d, i) => (
              <path key={i} d={d} className="u-face1" />
            ))}
            {units.map((u) => (
              <path key={u.label} d={u.d} className={`lb-day ${u.sky ? "u-sky today" : "u-face1"}`} data-day={u.label} data-on={focus === u.label} />
            ))}
          </svg>
          <AwakeBlock
            width={UW}
            look={{ x: -0.7, y: 0.2 }}
            className="lb-wall-crew"
            style={{ left: `${(crewX / W) * 100}%`, top: `${(sky.y / VH) * 100}%`, width: `${(UW / W) * 100}%`, height: "auto" }}
          />
          {fu ? (
            <div
              className="lb-daycard"
              aria-hidden="true"
              data-flip={fu.x > W * 0.7}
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
        <span className="mono">Tower B, sample project. One block per working day, one row per month.</span>
      </div>
    </div>
  );
}
