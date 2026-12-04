import { AwakeBlock } from "./crew";

// Running bond, 1.9:1 units, joints at 0.1 h. Two neutral face tones; the one Sky unit is today's report.
export const FACE = ["#E9E9E6", "#E2E2DE"];
export const SKY = "#7AB3E0";

const tone = (r: number, k: number) => FACE[(r * 7 + k * 13 + ((k * k) % 5)) % 3 === 0 ? 1 : 0];

type Rect = { x: number; y: number; w: number; key: string; fill: string };

/**
 * A wall of three courses that runs past both edges, built around one anchor: the Sky unit's centre sits at
 * x = half. The top course stops at the Sky unit; the awake block stands in the next slot.
 */
export function HeroWall({ half = 1600, unit = 42, className = "", full = false }: { half?: number; unit?: number; className?: string; full?: boolean }) {
  const h = unit / 1.9;
  const j = Math.max(2, h * 0.1);
  const p = unit + j;
  const W = half * 2;
  const skyX = half - unit / 2;
  const rows: Rect[][] = [[], [], []];
  for (let k = 1; skyX - k * p > -unit; k++) rows[0]!.push({ x: skyX - k * p, y: 0, w: unit, key: `t${k}`, fill: tone(0, k)! });
  if (full) for (let k = 1; skyX + k * p < W; k++) rows[0]!.push({ x: skyX + k * p, y: 0, w: unit, key: `r${k}`, fill: tone(0, k + 40)! });
  const start = (off: number) => skyX + off - Math.ceil((skyX + off + unit) / p) * p;
  for (let x = start(-p / 2), k = 0; x < W; x += p, k++) rows[1]!.push({ x, y: h + j, w: unit, key: `m${k}`, fill: tone(1, k)! });
  for (let x = start(0), k = 0; x < W; x += p, k++) rows[2]!.push({ x, y: 2 * (h + j), w: unit, key: `b${k}`, fill: tone(2, k)! });
  const H = 3 * h + 2 * j;
  return (
    <div className={`lc-herowall ${className}`} style={{ width: W, height: H, marginLeft: -half }} aria-hidden="true">
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        {rows.flat().map((r) => (
          <rect key={r.key} x={r.x} y={r.y} width={r.w} height={h} rx={1.5} fill={r.fill} />
        ))}
        <rect className="lc-sky-lay" x={skyX} y={0} width={unit} height={h} rx={1.5} fill={SKY} />
      </svg>
      {!full && <div className="lc-herowall-awake" style={{ left: skyX + p, top: 0 }}>
        <AwakeBlock width={unit} look={-1} className="lc-blink-once" />
      </div>}
    </div>
  );
}

/** One plain course for the footer, Sky unit last (optional), faceless. */
export function Course({ count, unit = 42, sky = false }: { count: number; unit?: number; sky?: boolean }) {
  const h = unit / 1.9;
  const j = Math.max(2, h * 0.1);
  const p = unit + j;
  return (
    <svg width={count * p - j} height={h} viewBox={`0 0 ${count * p - j} ${h}`} aria-hidden="true">
      {Array.from({ length: count }, (_, k) => (
        <rect key={k} x={k * p} y={0} width={unit} height={h} rx={1.5} fill={sky && k === count - 1 ? SKY : tone(3, k)} />
      ))}
    </svg>
  );
}
