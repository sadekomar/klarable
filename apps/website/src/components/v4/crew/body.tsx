// <CrewBody>: one member as a static SVG, server HTML (CREW-LIFE.md 1 and 11). The brand's 2D block: 1.90 : 1, top
// corners 0.20 H, foot corners 0.08 H, two arched eye holes cut through the body so the page shows through, round
// ink pupils, a mortar bed of 0.10 H. Each member stands in its rest stance (1.3).
//
// These are the engine's own nodes. Each eye is one shape, cut from the solid block by a mask: the hole, minus the
// lid, minus the cheek, minus the arch (nested clip paths, so a face is always one clean shape with no seams). A pupil
// sits in it and a lash line shows when it is shut. Each part moves only by `transform` (5.1). The engine finds them
// by their data attributes, so the first paint and the living crew are one drawing.
import { useId, type CSSProperties } from "react";
import { BLOCK_D, EYES, PUPIL_R, STANCE, TOTAL_H, BODY_W, VIEWBOX, BED, LASH_W, archCutD, cheekCutD, eyeBox, eyeTransforms, faceOf, lashD, lidCutD, restHoleD } from "./geometry";
import type { CrewKind, CrewPose } from "./types";
import styles from "./crew.module.css";

export type CrewBodyProps = {
  kind: CrewKind;
  /** visual height in px: the block and its bed */
  height: number;
  pose?: CrewPose;
  /** false: no stance transform on the SVG (the stage's wrapper carries it) */
  stance?: boolean;
  className?: string;
};

/** Asleep (CREW-LIFE.md 8.6): lids shut to the lash line, slumped to sy 0.97. All lean one way, toward the neighbour on their right;
 *  the Closer, last in the row on today's unit, sits square for them to lean on. */
export const ASLEEP_ROLL: Record<CrewKind, number> = { planner: 3, counter: 3, chaser: 3, closer: 0 };

export function CrewBody({ kind, height, pose = "rest", stance = true, className = "" }: CrewBodyProps) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const asleep = pose === "asleep";
  const face = faceOf(kind, asleep ? "asleep" : "neutral");
  const st = STANCE[kind];
  const sy = asleep ? 0.97 : st.sy;
  const roll = asleep ? ASLEEP_ROLL[kind] : st.roll;
  const style = {
    "--crew-fill": `var(--crew-${kind})`,
    // a roll pivots on the low foot corner, so the block rises by what that corner would sink (never into the bed)
    ...(stance && (sy !== 1 || roll !== 0)
      ? {
          transform: `translateY(${-Math.round((BODY_W / 2 - 0.06) * Math.sin((Math.abs(roll) * Math.PI) / 180) * (height / TOTAL_H) * Math.pow(sy, -0.6) * 100) / 100}px) rotate(${roll}deg) scale(${Math.round(Math.pow(sy, -0.6) * 1000) / 1000},${sy})`,
        }
      : {}),
  } as CSSProperties;
  const tr = EYES.map((e, i) => eyeTransforms(e, i === 0 ? face.lidL : face.lidR, face.cheek, face.scale, face.px, face.py, face.pk, face.tilt, face.arch));

  return (
    <svg
      className={`${styles.body} ${className}`}
      data-kind={kind}
      data-pose={pose}
      viewBox={VIEWBOX}
      width={Math.round(((height * BODY_W) / TOTAL_H) * 100) / 100}
      height={height}
      aria-hidden="true"
      focusable="false"
      style={style}
    >
      <defs>
        {EYES.map((e, i) => {
          const t = tr[i]!;
          const id = `${uid}e${i}`;
          return (
            <g key={i}>
              <clipPath id={`${id}r`}>
                <path data-a="" d={archCutD(e)} clipRule="evenodd" transform={t.arch} />
              </clipPath>
              <clipPath id={`${id}c`} clipPath={`url(#${id}r)`}>
                <path data-c="" d={cheekCutD(e)} clipRule="evenodd" transform={t.cheek} />
              </clipPath>
              <clipPath id={`${id}l`} clipPath={`url(#${id}c)`}>
                <path data-l="" d={lidCutD(e)} clipRule="evenodd" transform={t.lid} />
              </clipPath>
              <clipPath id={`${id}a`} clipPath={`url(#${id}l)`}>
                <path data-h="" d={restHoleD(e)} transform={t.hole} />
              </clipPath>
            </g>
          );
        })}
        <mask id={`${uid}m`} maskUnits="userSpaceOnUse" x={-BODY_W} y={-TOTAL_H * 2} width={BODY_W * 2} height={TOTAL_H * 3}>
          <rect x={-BODY_W} y={-TOTAL_H * 2} width={BODY_W * 2} height={TOTAL_H * 3} fill="#fff" />
          {EYES.map((e, i) => {
            const b = eyeBox(e);
            return <rect key={i} x={b.x} y={b.y} width={b.w} height={b.h} fill="#000" clipPath={`url(#${uid}e${i}a)`} />;
          })}
        </mask>
      </defs>
      <path d={BLOCK_D} fill="var(--crew-fill)" mask={`url(#${uid}m)`} />
      {EYES.map((e, i) => (
        <g key={i}>
          <g clipPath={`url(#${uid}e${i}a)`}>
            <circle data-p="" r={PUPIL_R} fill="var(--color-text)" transform={tr[i]!.pupil} />
          </g>
          <path data-k="" d={lashD(e)} fill="none" stroke="var(--color-text)" strokeWidth={LASH_W} strokeLinecap="round" transform={tr[i]!.lash} />
        </g>
      ))}
      <rect data-b="" x={-BODY_W / 2} y={-BED} width={BODY_W} height={BED} fill="var(--color-wall-bed)" />
    </svg>
  );
}
