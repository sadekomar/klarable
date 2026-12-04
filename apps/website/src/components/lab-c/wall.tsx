"use client";

import { AwakeBlock } from "./crew";
import { useTune } from "./tune-root";

// Running bond, 1.9:1 units, joints at 0.1 h (the Tune panel's Unit and Joint knobs scale both). One stone face for every unit; the one Sky unit is today's report.
export const FACE = "#E2E0DA";
export const SKY = "#7AB3E0";

type Rect = { x: number; y: number; w: number; key: string };

/**
 * A wall of three courses that runs past both edges, built around one anchor: the Sky unit's centre sits at
 * x = half. The top course stops at the Sky unit; the awake block stands in the next slot. `asleep` is the close:
 * the same block closes its eyes as the end of the page scrolls in (?t10).
 */
export function HeroWall({ half = 1600, unit: base = 42, className = "", asleep = false }: { half?: number; unit?: number; className?: string; asleep?: boolean }) {
  const { block, joint } = useTune();
  // `base` is the unit at the build's 56 px; the knob scales it, so the phone wall keeps its proportion.
  const unit = Math.round(((base * block) / 56) * 10) / 10;
  const h = unit / 1.9;
  const j = Math.max(2, (h * joint) / 100);
  const p = unit + j;
  const W = half * 2;
  const skyX = half - unit / 2;
  const rows: Rect[][] = [[], [], []];
  for (let k = 1; skyX - k * p > -unit; k++) rows[0]!.push({ x: skyX - k * p, y: 0, w: unit, key: `t${k}` });
  const start = (off: number) => skyX + off - Math.ceil((skyX + off + unit) / p) * p;
  for (let x = start(-p / 2), k = 0; x < W; x += p, k++) rows[1]!.push({ x, y: h + j, w: unit, key: `m${k}` });
  for (let x = start(0), k = 0; x < W; x += p, k++) rows[2]!.push({ x, y: 2 * (h + j), w: unit, key: `b${k}` });
  const H = 3 * h + 2 * j;
  return (
    <div className={`lc-herowall ${className}`} style={{ width: W, height: H, marginLeft: -half }} aria-hidden="true">
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        <g fill={FACE}>
          {rows.flat().map((r) => (
            <rect key={r.key} x={r.x} y={r.y} width={r.w} height={h} rx={1.5} />
          ))}
        </g>
        <rect className="lc-sky-lay" x={skyX} y={0} width={unit} height={h} rx={1.5} fill={SKY} />
      </svg>
      <div className="lc-herowall-awake" style={{ left: skyX + p, top: 0 }}>
        <AwakeBlock width={unit} look={asleep ? 0 : -1} className={asleep ? "lc-drowsy" : "lc-blink-once"} />
      </div>
    </div>
  );
}
