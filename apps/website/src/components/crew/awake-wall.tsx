"use client";

import { useEffect, useRef, useState } from "react";
import { wall, TONE } from "@/components/brand/wall.js";
import { LiveBlock, type Expression } from "./live-block";

const v = (t: string) => `var(--color-${t})`;

// The quiet wall with one block awake. A full-width wall in running bond; when it comes into view, today's
// Sky unit is lowered into the top course, the crew block laid beside it watches it land and celebrates,
// then settles and follows your cursor. Built from wall.js, so every brand rule of the wall still holds.
export function AwakeWall({ className = "" }: { className?: string }) {
  const box = useRef<HTMLDivElement>(null);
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
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      ro.disconnect();
      io.disconnect();
      timers.forEach(clearTimeout);
    };
  }, []);

  const h = Math.round(Math.max(58, Math.min(92, cw / 15)));
  const rows = cw < 640 ? 2 : 3;
  const step0 = 2 * h;
  const today = Math.max(2, Math.round((cw * 0.52) / step0));
  const w = wall({ W: cw, h, rows, today, line: true, seed: 7 });
  const top = w.units.filter((u) => u.today);
  const sky = top[top.length - 1]!;
  const step = w.step;
  // the crew block is laid as the next unit after today's
  const bx = sky.x + sky.w + w.j, by = sky.y, bw = w.uw;
  const extra = h * 0.9; // headroom for the burst above the top course
  const H = w.H + extra;
  const mortar = w.mortar.map((m, i) => (i === 0 ? { ...m, w: m.w + step } : m));
  const line = w.line && w.line.x1 + step < w.W ? { ...w.line, x1: w.line.x1 + step } : null;
  const s = bw / 1.9; // px per crew unit
  const crew = {
    left: ((bx + bw / 2 - 1.75 * s) / w.W) * 100,
    top: ((extra + by + h - 1.75 * s) / H) * 100,
    width: ((3.5 * s) / w.W) * 100,
  };

  const expression: Expression = phase === "landed" ? "done" : phase === "awake" ? "neutral" : "thinking";
  const gaze = phase === "wait" || phase === "drop" ? { x: -0.9, y: -0.9 } : phase === "landed" ? null : null;

  return (
    <div ref={box} className={`relative w-full ${className}`}>
      <svg viewBox={`0 ${-extra} ${w.W} ${H}`} className="block h-auto w-full" aria-hidden>
        {mortar.map((m, i) => (
          <rect key={i} x={m.x} y={m.y} width={m.w} height={m.h} style={{ fill: v(TONE.mortar) }} />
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
