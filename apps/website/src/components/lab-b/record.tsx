"use client";

import { useEffect, useRef, useState } from "react";
import { cornersFor, hash, unitPath } from "@/components/brand/wall.js";

export type MonthCourse = { month: string; days: string[] };

const H = 25; // course height in SVG units; one unit = one working day
const J = H * 0.1;
const UW = H * 1.9;
const STEP = UW + J;

/**
 * Showpiece 4, the wall of days. One course per month of Tower B (bottom course June), each as long as that month's
 * working days, toothed on the right. The top course stops at the sample date; its last unit is today's Sky unit,
 * lowered once when the wall is 40% in view. A timber storey rod at the left marks the months at the bed joints.
 */
export function RecordWall({ courses, latest }: { courses: MonthCourse[]; latest: string }) {
  const n = courses.length;
  const maxDays = Math.max(...courses.map((c) => c.days.length));
  const W = maxDays * STEP + STEP / 2 + 120; // room for the string line to run on past the longest course
  const VH = n * (H + J) + 8;
  const [rt, rb] = cornersFor(H);

  type U = { x: number; y: number; d: string; tone: string; label: string; sky: boolean };
  const units: U[] = [];
  const beds: { x: number; y: number; w: number; h: number }[] = [];
  courses.forEach((c, i) => {
    const fromBottom = i;
    const y = 8 + (n - 1 - i) * (H + J);
    const x0 = fromBottom % 2 ? STEP / 2 : 0;
    const last = c.days.length - 1;
    beds.push({ x: x0, y: i === n - 1 ? y + rt * H : y, w: c.days.length * STEP - J, h: i === n - 1 ? H + J - rt * H : H + J });
    c.days.forEach((label, k) => {
      const x = x0 + k * STEP;
      const sky = i === n - 1 && k === last;
      units.push({ x, y, d: unitPath(x, y, UW, H, rt, rb), tone: hash(fromBottom, k, 4) < 0.5 ? "u-face1" : "u-face2", label: `${label} ${c.month}`, sky });
    });
  });
  const sky = units.find((u) => u.sky)!;
  const lineX1 = sky.x + UW + J * 2;
  const lineX2 = W - 6;
  const lineY = sky.y + 0.6;
  const sag = (lineX2 - lineX1) * 0.006;

  const box = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const [armed, setArmed] = useState(false);
  const [laid, setLaid] = useState(false);
  const [tip, setTip] = useState<{ x: number; y: number; text: string } | null>(null);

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

  const onOver = (e: React.PointerEvent<SVGSVGElement>) => {
    if (e.pointerType !== "mouse") return;
    const t = (e.target as Element).closest("[data-day]");
    const b = box.current?.getBoundingClientRect();
    if (!t || !b) return setTip(null);
    const r = t.getBoundingClientRect();
    setTip({ x: r.left + r.width / 2 - b.left, y: r.top - b.top, text: t.getAttribute("data-day") ?? "" });
  };

  const skyLeft = ((sky.x + UW / 2) / W) * 100;
  const skyTop = (sky.y / VH) * 100;

  return (
    <div className="lb-wall" ref={box} data-armed={armed} data-laid={laid}>
      <div className="lb-rod" aria-hidden="true">
        <svg viewBox={`0 0 76 ${VH}`} preserveAspectRatio="none">
          <rect x="30" y="2" width="9" height={VH - 2} rx="1.5" fill="#E9DCC3" />
          <rect x="30" y="2" width="9" height={VH - 2} rx="1.5" fill="none" stroke="#C9B48E" strokeWidth="0.8" vectorEffect="non-scaling-stroke" />
        </svg>
        {courses.map((c, i) => {
          const bedY = 8 + (n - 1 - i) * (H + J) + H + J / 2; // the bed joint under the course
          return (
            <span
              key={c.month}
              className="mono"
              style={{ position: "absolute", top: `${(bedY / VH) * 100}%`, left: 0, right: 0, transform: "translateY(-100%)", display: "flex", alignItems: "flex-end", gap: 4, fontSize: 12, color: "var(--ink6)", lineHeight: 1 }}
            >
              <span style={{ width: 26, textAlign: "right" }}>{c.month}</span>
              <span style={{ width: 16, height: 1, background: "var(--ink)", marginBottom: -0.5, marginLeft: 2 }} />
            </span>
          );
        })}
      </div>
      <div className="lb-wall-scroller" style={{ position: "relative" }}>
        <svg
          ref={svg}
          className="lb-wall-svg"
          viewBox={`0 0 ${W} ${VH}`}
          role="img"
          aria-label="Drawing of a wall for Tower B, a sample project: one block for each working day, one row for each month. The newest block, the latest report, is light blue."
          onPointerMove={onOver}
          onPointerLeave={() => setTip(null)}
        >
          {beds.map((b, i) => (
            <rect key={i} className="u-mortar" x={b.x} y={b.y} width={b.w} height={b.h} />
          ))}
          {units.map((u) => (
            <path key={u.label} d={u.d} className={`lb-day ${u.sky ? "u-sky today" : u.tone}`} data-day={u.label} />
          ))}
          <path d={`M${lineX1} ${lineY} Q${(lineX1 + lineX2) / 2} ${lineY + sag * 2} ${lineX2} ${lineY}`} className="u-line" strokeWidth="1" opacity="0.7" />
          <rect x={lineX2} y={lineY - 5} width="4" height="10" rx="1" fill="var(--color-stone-600)" />
        </svg>
        <div
          className="leader mono"
          aria-hidden="true"
          style={{ position: "absolute", left: `${skyLeft}%`, top: `${skyTop}%`, transform: "translateY(calc(-100% - 10px))", display: "flex", alignItems: "flex-end", gap: 8, whiteSpace: "nowrap", color: "var(--ink)", fontSize: 12.5 }}
        >
          <span style={{ width: 1, height: 22, background: "var(--ink)", marginBottom: -10 }} />
          <span>{latest}</span>
        </div>
      </div>
      <span className="lb-tip" data-on={tip !== null} style={tip ? { left: tip.x, top: tip.y } : undefined} aria-hidden="true">
        {tip?.text}
      </span>
    </div>
  );
}
