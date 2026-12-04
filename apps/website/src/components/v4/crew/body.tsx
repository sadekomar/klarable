// <CrewBody>: one member as a static SVG, server HTML (CREW-LIFE.md 1). The brand's 2D block: 1.90 : 1, top corners
// 0.20 H, foot corners 0.08 H, two arched eye holes cut through the body (0.38 x 0.54 H, gap 0.10 H, lid line at
// 0.18 H) so the page shows through, round ink pupils (r 0.1045 H), a mortar bed of 0.10 H. Each member in its rest
// stance (1.3). Ported from docs/landing/design/v4/crew-life/gen.mjs; the crew package owns it from here.
import { useId } from "react";
import type { CrewKind, CrewPose } from "./types";
import styles from "./crew.module.css";

type Face = { lid?: number; lidL?: number; lidR?: number; px?: number; py?: number; sy?: number; roll?: number; noPupil?: boolean };

/** Rest stances (CREW-LIFE.md 1.3) and asleep (the "asleep" state sketch). */
const POSES: Record<CrewPose, Record<CrewKind, Face>> = {
  rest: {
    closer: {},
    counter: { sy: 1.035, py: -0.03 },
    chaser: { roll: -3, px: 0.03 },
    planner: { sy: 0.96, lid: 0.32, py: 0.04 },
  },
  asleep: {
    closer: { lid: 0.88, sy: 0.97, roll: 2, noPupil: true },
    counter: { lid: 0.88, sy: 0.97, roll: -2, noPupil: true },
    chaser: { lid: 0.88, sy: 0.97, roll: 2, noPupil: true },
    planner: { lid: 0.9, sy: 0.95, roll: -1, noPupil: true },
  },
};

const f = (n: number) => Math.round(n * 1000) / 1000;
function rr(x: number, y: number, w: number, h: number, rt: number, rb: number) {
  return `M${f(x + rt)} ${f(y)}H${f(x + w - rt)}Q${f(x + w)} ${f(y)} ${f(x + w)} ${f(y + rt)}V${f(y + h - rb)}Q${f(x + w)} ${f(y + h)} ${f(x + w - rb)} ${f(y + h)}H${f(x + rb)}Q${f(x)} ${f(y + h)} ${f(x)} ${f(y + h - rb)}V${f(y + rt)}Q${f(x)} ${f(y)} ${f(x + rt)} ${f(y)}Z`;
}

/** Drawn in H units: the block is 1.9 wide and 1 tall (0.9 body over a 0.1 bed), foot centre at (0, 0). */
const W = 1.9;
const PAD = 0.12; // room for lean and stance

export type CrewBodyProps = {
  kind: CrewKind;
  /** visual height in px (body and bed) */
  height: number;
  pose?: CrewPose;
  className?: string;
};

export function CrewBody({ kind, height, pose = "rest", className = "" }: CrewBodyProps) {
  const uid = useId().replace(/:/g, "");
  const s = POSES[pose][kind];
  const { lid = 0, px = 0, py = 0, sy = 1, roll = 0, noPupil = false } = s;
  const top = -0.9;
  const x0 = -W / 2;
  const holeW = 0.38;
  const holeH = 0.54;
  const gap = 0.1;
  const hy = top + 0.18;
  const holes = [-1, 1].map((k) => ({ x: k * (gap / 2 + 0.19) - holeW / 2, y: hy, k }));
  const holeD = (h: { x: number; y: number }) => rr(h.x, h.y, holeW, holeH, 0.04, 0.084);
  const t = `rotate(${roll}) scale(${f(Math.pow(sy, -0.6))} ${sy})`;
  const vb = `${f(x0 - PAD)} ${f(-1 - PAD)} ${f(W + 2 * PAD)} ${f(1 + PAD)}`;
  const width = (height * (W + 2 * PAD)) / (1 + PAD);

  return (
    <svg
      className={`${styles.body} ${className}`}
      data-kind={kind}
      data-pose={pose}
      viewBox={vb}
      width={f(width)}
      height={f((height * (1 + PAD)) / 1)}
      aria-hidden="true"
      focusable="false"
      style={{ ["--crew-fill" as string]: `var(--crew-${kind})` }}
    >
      <defs>
        <mask id={`${uid}m`} maskUnits="userSpaceOnUse" x={x0 - 0.2} y={-1.2} width={W + 0.4} height={1.4}>
          <rect x={x0 - 0.2} y={-1.2} width={W + 0.4} height={1.4} fill="#fff" />
          {holes.map((h, i) => {
            const l = (h.k < 0 ? s.lidL : s.lidR) ?? lid;
            return (
              <g key={i}>
                <clipPath id={`${uid}l${i}`}>
                  <rect x={h.x - 0.02} y={h.y + holeH * l} width={holeW + 0.04} height={holeH * (1 - l) + 0.02} />
                </clipPath>
                <path d={holeD(h)} fill="#000" clipPath={`url(#${uid}l${i})`} />
              </g>
            );
          })}
        </mask>
      </defs>
      <g transform={t}>
        {!noPupil &&
          holes.map((h, i) => (
            <circle key={i} className={styles.pupil} cx={f(h.x + holeW / 2 + px)} cy={f(h.y + holeH / 2 + py)} r={0.1045} fill="var(--color-text)" />
          ))}
        <path d={rr(x0, top, W, 0.9, 0.2, 0.08)} fill="var(--crew-fill)" mask={`url(#${uid}m)`} />
        <rect x={x0} y={-0.1} width={W} height={0.1} fill="var(--color-wall-bed)" />
      </g>
    </svg>
  );
}
