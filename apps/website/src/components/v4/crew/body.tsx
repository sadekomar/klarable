// <CrewBody>: one member as a static SVG, server HTML (CREW-LIFE.md 1 and 11). The brand's 2D block: 1.90 : 1, top
// corners 0.20 H, foot corners 0.08 H, two arched eye holes cut through the body so the page shows through, round
// ink pupils, a mortar bed of 0.10 H. Each member stands in its rest stance (1.3).
//
// These are the engine's own nodes: inside each hole a pupil, and a frame, a lid and a cheek in the body colour, each
// moved only by `transform` (5.1, "one honest shortcut"). The engine finds them by their data attributes, so the
// first paint and the living crew are one drawing.
import { useId, type CSSProperties } from "react";
import { BODY_D, EYES, PUPIL_R, STANCE, TOTAL_H, BODY_W, VIEWBOX, BED, LASH_W, archD, lashD, lashFillRect, lashOpacity, cheekD, eyeClipD, eyeTransforms, faceOf, frameD, lidRect } from "./geometry";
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
    ...(stance && (sy !== 1 || roll !== 0) ? { transform: `rotate(${roll}deg) scale(${Math.round(Math.pow(sy, -0.6) * 1000) / 1000},${sy})` } : {}),
  } as CSSProperties;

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
        {EYES.map((e, i) => (
          <clipPath key={i} id={`${uid}e${i}`}>
            <path d={eyeClipD(e)} />
          </clipPath>
        ))}
      </defs>
      <path d={BODY_D} fill="var(--crew-fill)" fillRule="evenodd" />
      {EYES.map((e, i) => {
        const t = eyeTransforms(e, i === 0 ? face.lidL : face.lidR, face.cheek, face.scale, face.px, face.py, face.pk, face.tilt, face.arch);
        const l = lidRect(e);
        const k = lashFillRect(e);
        return (
          <g key={i} clipPath={`url(#${uid}e${i})`}>
            <circle data-p="" r={PUPIL_R} fill="var(--color-text)" transform={t.pupil} />
            <g data-s="" transform={t.scale}>
              <g data-k="" opacity={lashOpacity(i === 0 ? face.lidL : face.lidR)} transform={t.lid}>
                <rect x={k.x} y={k.y} width={k.w} height={k.h} fill="var(--crew-fill)" />
                <path d={lashD(e)} fill="none" stroke="var(--color-text)" strokeWidth={LASH_W} strokeLinecap="round" />
              </g>
              <path d={frameD(e)} fill="var(--crew-fill)" fillRule="evenodd" />
              <rect data-l="" x={l.x} y={l.y} width={l.w} height={l.h} fill="var(--crew-fill)" transform={t.lid} />
              <path data-a="" d={archD(e)} fill="var(--crew-fill)" transform={t.arch} />
              <path data-c="" d={cheekD(e)} fill="var(--crew-fill)" transform={t.cheek} />
            </g>
          </g>
        );
      })}
      <rect data-b="" x={-BODY_W / 2} y={-BED} width={BODY_W} height={BED} fill="var(--color-wall-bed)" />
    </svg>
  );
}
