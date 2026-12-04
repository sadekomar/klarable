"use client";

import { useEffect, useRef, useState } from "react";
import { wall, TONE } from "@/components/brand/wall.js";
import { LiveBlock, type Expression } from "./live-block";

const v = (t: string) => `var(--color-${t})`;

// The quiet wall with one block awake. A full-width wall in running bond; when it comes into view, today's
// Sky unit is lowered into the top course, the crew block laid beside it watches it land and celebrates,
// then settles and follows your cursor. Built from wall.js, so every brand rule of the wall still holds.
export function AwakeWall({
  className = "",
  at = 0.52,
  lookAt = null,
}: {
  className?: string;
  /** Where today's unit lands, as a share of the wall's width. */
  at?: number;
  /** A gaze to hold once the block is awake (e.g. towards the phone under the cursor). */
  lookAt?: { x: number; y: number } | null;
}) {
  const box = useRef<HTMLDivElement>(null);
  const sentinel = useRef<HTMLDivElement>(null);
  const [cw, setCw] = useState(1440);
  const [phase, setPhase] = useState<"wait" | "drop" | "landed" | "awake">("wait");

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => e && setCw(Math.round(e.contentRect.width)));
    ro.observe(el);
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timers: number[] = [];
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e?.isIntersecting) return;
        io.disconnect();
        if (reduced) return setPhase("awake");
        setPhase("drop");
        timers.push(window.setTimeout(() => setPhase("landed"), 520));
        timers.push(window.setTimeout(() => setPhase("awake"), 2600));
      },
      { threshold: 0.6 },
    );
    // Play once the top course (where today lands) is fully in view.
    if (sentinel.current) io.observe(sentinel.current);
    return () => {
      ro.disconnect();
      io.disconnect();
      timers.forEach(clearTimeout);
    };
  }, []);

  const h = Math.round(Math.max(58, Math.min(80, cw / 16)));
  const rows = 2;
  const step0 = 2 * h;
  const today = Math.max(2, Math.round((cw * at) / step0));
  const w = wall({ W: cw, h, rows, today, line: false, seed: 7 });
  const top = w.units.filter((u) => u.today);
  const sky = top[top.length - 1]!;
  const step = w.step;
  // the crew block is laid as the next unit after today's
  const bx = sky.x + sky.w + w.j, by = sky.y, bw = w.uw;
  const extra = h * 0.9; // headroom for the burst above the top course
  const H = w.H + extra;
  // Mortar for the crew block: a perpend beside today's unit and the bed under it, but nothing behind it,
  // so its eyes (holes) show the page.
  const m0 = w.mortar[0]!;
  const mortar = [
    ...w.mortar,
    { x: m0.x + m0.w, y: m0.y, w: w.j, h: m0.h },
    { x: m0.x + m0.w, y: by + h, w: step, h: w.j },
  ];
  const line = w.line && w.line.x1 + step < w.W ? { ...w.line, x1: w.line.x1 + step } : null;
  const s = bw / 1.9; // px per crew unit
  const crew = {
    left: ((bx + bw / 2 - 1.75 * s) / w.W) * 100,
    top: ((extra + by + h - 1.75 * s) / H) * 100,
    width: ((3.5 * s) / w.W) * 100,
  };

  const expression: Expression = phase === "landed" ? "done" : phase === "awake" ? "neutral" : "thinking";
  const gaze = phase === "wait" || phase === "drop" ? { x: -0.9, y: -0.9 } : phase === "awake" ? lookAt : null;

  return (
    <div ref={box} className={`relative w-full ${className}`}>
      <svg viewBox={`0 ${-extra} ${w.W} ${H}`} className="block h-auto w-full" aria-hidden>
        {mortar.map((m, i) => (
          <rect key={i} x={m.x} y={m.y} width={Math.max(0, m.w)} height={Math.max(0, m.h)} style={{ fill: v(TONE.mortar) }} />
        ))}
        {w.units
          .filter((u) => !u.sky)
          .map((u, i) => (
            <path key={i} d={u.d} style={{ fill: v(u.tone) }} />
          ))}
        <g key={phase === "wait" ? "w" : "d"} className={phase === "wait" ? "opacity-0" : "k-laid"}>
          <path d={sky.d} style={{ fill: v(TONE.today) }} />
        </g>
        {line ? (
          <>
            <path d={`M${line.x1} ${line.y}H${line.x2}`} strokeWidth={line.width} style={{ stroke: v(TONE.line), fill: "none" }} />
            <rect x={line.tick.x} y={line.tick.y} width={line.tick.w} height={line.tick.h} style={{ fill: v(TONE.line) }} />
          </>
        ) : null}
      </svg>
      <div
        ref={sentinel}
        aria-hidden
        className="pointer-events-none absolute inset-x-0"
        style={{ top: `${((extra + by) / H) * 100}%`, height: `${(h / H) * 100}%` }}
      />
      <div className="absolute" style={{ left: `${crew.left}%`, top: `${crew.top}%`, width: `${crew.width}%` }}>
        <LiveBlock
          expression={expression}
          gaze={gaze}
          bed={false}
          className="block h-auto w-full"
          title="The Klarable crew block, laid on the wall beside today's sky blue block"
        />
      </div>
    </div>
  );
}
