// The crew's one drawing, in numbers (CREW-LIFE.md 1). Pure: no React, no DOM. Shared by the server body (body.tsx)
// and the engine (engine.ts), so the first paint and the living crew are the same nodes.
//
// Units are H, the block's height. Origin at the foot centre, y down (SVG). The block is 1.90 x 1.00 H with a
// 0.10 H mortar bed flush under it, so the whole drawing is 1.10 H tall. A member's `height` prop is that whole
// drawing (block and bed), in px.
import type { CrewKind } from "./types";

export const BODY_W = 1.9;
export const BODY_H = 1.0;
export const BED = 0.1;
export const TOTAL_H = BODY_H + BED;
const TOP = -TOTAL_H; // the block's top edge
const R_TOP = 0.2;
const R_FOOT = 0.08;

/** Eye holes: tall arches 0.38 x 0.54 H, 0.10 H apart, the flat lid line 0.18 H under the block's top. */
export const HOLE = { w: 0.38, h: 0.54, gap: 0.1, lid: 0.18, rt: 0.04, rb: 0.084 } as const;
export const PUPIL_R = 0.1045;
/** The biggest the eyes ever open (surprise is 1.16). The body is cut to this; a frame closes it to the face. */
export const EYE_MAX = 1.18;

export const EYE_Y = TOP + HOLE.lid + HOLE.h / 2;
export const EYES = [-1, 1].map((k) => ({ k, cx: k * (HOLE.gap / 2 + HOLE.w / 2), cy: EYE_Y })) as readonly { k: number; cx: number; cy: number }[];

export const VIEWBOX = `${-BODY_W / 2} ${TOP} ${BODY_W} ${TOTAL_H}`;

const f = (n: number) => Math.round(n * 10000) / 10000;

/** A rounded rectangle with its own top and foot corner radii. */
export function rr(x: number, y: number, w: number, h: number, rt: number, rb: number) {
  return `M${f(x + rt)} ${f(y)}H${f(x + w - rt)}Q${f(x + w)} ${f(y)} ${f(x + w)} ${f(y + rt)}V${f(y + h - rb)}Q${f(x + w)} ${f(y + h)} ${f(x + w - rb)} ${f(y + h)}H${f(x + rb)}Q${f(x)} ${f(y + h)} ${f(x)} ${f(y + h - rb)}V${f(y + rt)}Q${f(x)} ${f(y)} ${f(x + rt)} ${f(y)}Z`;
}

/** One eye hole at scale s about its centre. */
export function holeD(cx: number, cy: number, s = 1) {
  const w = HOLE.w * s;
  const h = HOLE.h * s;
  return rr(cx - w / 2, cy - h / 2, w, h, HOLE.rt * s, HOLE.rb * s);
}

/** The block with both holes cut at their widest (one compound path, evenodd): the page shows through. */
export const BODY_D = rr(-BODY_W / 2, TOP, BODY_W, BODY_H, R_TOP, R_FOOT) + EYES.map((e) => holeD(e.cx, e.cy, EYE_MAX)).join("");

/** Where an eye's moving parts may paint: the widest hole and a hair more, so the frame overlaps the body and no
 *  seam shows. */
export const eyeClipD = (e: { cx: number; cy: number }) => holeD(e.cx, e.cy, EYE_MAX + 0.03);

/** The frame: body colour everywhere in the clip except the hole at rest. Scaled about the eye centre for surprise. */
export const frameD = (e: { cx: number; cy: number }) => {
  const w = HOLE.w * EYE_MAX + 0.1;
  const h = HOLE.h * EYE_MAX + 0.1;
  return `M${f(e.cx - w / 2)} ${f(e.cy - h / 2)}h${f(w)}v${f(h)}h${f(-w)}Z` + holeD(e.cx, e.cy, 1);
};

/** The lid: body colour above the hole, slid down by lid x hole height. */
export const lidRect = (e: { cx: number; cy: number }) => ({ x: e.cx - HOLE.w, y: e.cy - HOLE.h / 2 - HOLE.h - 0.1, w: HOLE.w * 2, h: HOLE.h + 0.1 });
/** The cheek: an ellipse under the hole, raised by cheek x hole height (happy eyes become arches). */
export const cheekEllipse = (e: { cx: number; cy: number }) => ({ cx: e.cx, cy: e.cy + HOLE.h / 2 + HOLE.h * 0.55, rx: HOLE.w * 0.62, ry: HOLE.h * 0.55 });

/** A face: lids 0 open to 1 shut, cheek 0 to 0.7, eye scale, pupil offset (H) and whether the pupils show. */
export type Face = { lidL: number; lidR: number; cheek: number; scale: number; px: number; py: number; pk: number };

export type Expression =
  | "neutral"
  | "pleased"
  | "happy"
  | "petted"
  | "surprised"
  | "startled"
  | "determined"
  | "focused"
  | "drowsy"
  | "asleep"
  | "worried"
  | "tickled"
  | "held"
  | "landed";

type FacePart = Partial<Omit<Face, "lidL" | "lidR">> & { lid?: number; lidL?: number; lidR?: number };

/** CREW-LIFE.md states sketch, by name. */
export const EXPRESSIONS: Record<Expression, FacePart> = {
  neutral: {},
  pleased: { cheek: 0.32 },
  happy: { cheek: 0.5, scale: 1.08, py: -0.03 },
  petted: { lid: 0.3, cheek: 0.64, pk: 0, py: -0.03 },
  surprised: { scale: 1.16 },
  startled: { scale: 1.16 },
  determined: { lid: 0.34 },
  focused: { lid: 0.14 },
  drowsy: { lid: 0.58, py: 0.02 },
  asleep: { lid: 0.88, pk: 0 },
  worried: { lid: 0.16, scale: 1.08, py: -0.02 },
  tickled: { lid: 0.36, cheek: 0.6, pk: 0 },
  held: { scale: 1.1, py: 0.03 },
  landed: { lid: 0.2 },
};

/** Rest stances (CREW-LIFE.md 1.3): told apart by stance and timing, not only colour. */
export type Stance = { sy: number; roll: number; px: number; py: number; lid: number };
export const STANCE: Record<CrewKind, Stance> = {
  closer: { sy: 1, roll: 0, px: 0, py: 0, lid: 0 },
  counter: { sy: 1.035, roll: 0, px: 0, py: -0.03, lid: 0 },
  chaser: { sy: 1, roll: -3, px: -0.03, py: 0, lid: 0 },
  planner: { sy: 0.96, roll: 0, px: 0, py: 0.04, lid: 0.32 },
};

const FACES = new Map<string, Face>();

/** A member's face for an expression (memoised; callers may change the copy they get). */
export function faceOf(kind: CrewKind, e: Expression): Face {
  const key = kind + e;
  let f = FACES.get(key);
  if (!f) FACES.set(key, (f = buildFace(kind, e)));
  return { ...f };
}

function buildFace(kind: CrewKind, e: Expression): Face {
  const st = STANCE[kind];
  const x = EXPRESSIONS[e];
  const rest = e === "neutral";
  const lid = x.lid ?? (rest ? st.lid : 0);
  return {
    lidL: x.lidL ?? lid,
    lidR: x.lidR ?? lid,
    cheek: x.cheek ?? 0,
    scale: x.scale ?? 1,
    px: x.px ?? (rest ? st.px : 0),
    py: x.py ?? (rest ? st.py : 0),
    pk: x.pk ?? 1,
  };
}

const r3 = (n: number) => Math.round(n * 1000) / 1000;

/** The four transforms of one eye, as SVG transform strings. Used by the server body and every engine frame. */
export function eyeTransforms(e: { cx: number; cy: number }, lid: number, cheek: number, scale: number, px: number, py: number, pk: number) {
  const s = r3(scale);
  return {
    pupil: `translate(${r3(e.cx + px)} ${r3(e.cy + py)}) scale(${r3(pk)})`,
    scale: `matrix(${s} 0 0 ${s} ${r3(e.cx * (1 - s))} ${r3(e.cy * (1 - s))})`,
    // a shut lid runs a hair past the hole's foot, so no seam shows
    lid: `translate(0 ${r3(Math.max(0, Math.min(1.06, lid >= 0.995 ? 1.06 : lid)) * HOLE.h)})`,
    cheek: `translate(0 ${r3(-Math.max(0, cheek) * HOLE.h)})`,
  };
}

/** The wrapper transform: x, y (px, y up), roll (deg) and sy about the foot; sx keeps the volume. */
export function bodyTransform(xPx: number, yPx: number, roll: number, sy: number) {
  const sx = Math.pow(sy, -0.6);
  return `translate(${Math.round(xPx * 100) / 100}px,${Math.round(-yPx * 100) / 100}px) rotate(${Math.round(roll * 100) / 100}deg) scale(${Math.round(sx * 1000) / 1000},${Math.round(sy * 1000) / 1000})`;
}

/** Temperament (CREW-LIFE.md 3): body and pupil springs (w, z), and the order they fall asleep in. */
export const TEMPER: Record<CrewKind, { body: [number, number]; pupil: [number, number]; sleepOrder: number }> = {
  closer: { body: [9, 0.8], pupil: [22, 0.85], sleepOrder: 1 },
  counter: { body: [13, 0.7], pupil: [28, 0.75], sleepOrder: 3 },
  chaser: { body: [15, 0.65], pupil: [30, 0.7], sleepOrder: 2 },
  planner: { body: [8, 0.9], pupil: [18, 0.9], sleepOrder: 0 },
};
