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

/** Eye holes: tall arches 0.38 x 0.54 H, 0.10 H apart, the flat lid line 0.18 H under the block's top. The sides taper
 *  to 0.92 of the width and the foot is a round arch (the live site's D-shaped holes, picks/9.webp), so the hole reads
 *  as an eye and not a window. */
export const HOLE = { w: 0.38, h: 0.54, gap: 0.1, lid: 0.18, rt: 0.045, rb: 0.15, taper: 0.92 } as const;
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

/** A closed polygon with each corner rounded by its own radius (cubic, close to a circle arc). */
function roundPoly(pts: readonly [number, number][], r: readonly number[]) {
  const n = pts.length;
  let d = "";
  for (let i = 0; i < n; i++) {
    const p = pts[i]!;
    const a = pts[(i + n - 1) % n]!;
    const b = pts[(i + 1) % n]!;
    const ua = [a[0] - p[0], a[1] - p[1]];
    const ub = [b[0] - p[0], b[1] - p[1]];
    const la = Math.hypot(ua[0]!, ua[1]!);
    const lb = Math.hypot(ub[0]!, ub[1]!);
    const ri = Math.min(r[i]!, la / 2, lb / 2);
    const p1 = [p[0] + (ua[0]! / la) * ri, p[1] + (ua[1]! / la) * ri];
    const p2 = [p[0] + (ub[0]! / lb) * ri, p[1] + (ub[1]! / lb) * ri];
    const k = 0.5523;
    const c1 = [p1[0]! + (p[0] - p1[0]!) * k, p1[1]! + (p[1] - p1[1]!) * k];
    const c2 = [p2[0]! + (p[0] - p2[0]!) * k, p2[1]! + (p[1] - p2[1]!) * k];
    d += `${i ? "L" : "M"}${f(p1[0]!)} ${f(p1[1]!)}C${f(c1[0]!)} ${f(c1[1]!)} ${f(c2[0]!)} ${f(c2[1]!)} ${f(p2[0]!)} ${f(p2[1]!)}`;
  }
  return d + "Z";
}

/** One eye hole at scale s about its centre: a flat lid line with small corners, sides tapering to 0.92, a round foot. */
export function holeD(cx: number, cy: number, s = 1) {
  const w = HOLE.w * s;
  const h = HOLE.h * s;
  const ins = (w * (1 - HOLE.taper)) / 2;
  const x0 = cx - w / 2;
  const y0 = cy - h / 2;
  const y1 = cy + h / 2;
  return roundPoly(
    [
      [x0, y0],
      [x0 + w, y0],
      [x0 + w - ins, y1],
      [x0 + ins, y1],
    ],
    [HOLE.rt * s, HOLE.rt * s, HOLE.rb * s, HOLE.rb * s],
  );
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

/** The lid: body colour above the hole, slid down by lid x hole height, tilted about the middle of its edge. */
export const lidRect = (e: { cx: number; cy: number }) => ({ x: e.cx - HOLE.w, y: e.cy - HOLE.h / 2 - HOLE.h - 0.1, w: HOLE.w * 2, h: HOLE.h + 0.1 });
/** The cheek: a dome as wide as the hole on a block, raised by cheek x hole height. Its top is a clean upward arch. */
export const cheekD = (e: { cx: number; cy: number }) => {
  const rx = HOLE.w * 0.5;
  const ry = HOLE.h * 0.5;
  const y = e.cy + HOLE.h / 2 + ry;
  return `M${f(e.cx - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 0 1 ${f(e.cx + rx)} ${f(y)}V${f(y + HOLE.h * 1.5)}H${f(e.cx - rx)}Z`;
};
/** The arch: body colour in the hole's two top corners, outside an ellipse of the same size as the cheek's dome, so the
 *  hole's top becomes an arch parallel to the cheek's. With the cheek up and the pupils hidden, a glad eye is a clean
 *  crescent (the arches of states.png). Opened by stretching it sideways (scaleX 4 leaves the corners square). */
export const archD = (e: { cx: number; cy: number }) => {
  const rx = HOLE.w * 0.5;
  const ry = HOLE.h * 0.5;
  const top = e.cy - HOLE.h / 2;
  const x0 = e.cx - HOLE.w;
  const x1 = e.cx + HOLE.w;
  return `M${f(x0)} ${f(top - 0.2)}H${f(x1)}V${f(top + ry)}H${f(e.cx + rx)}A${f(rx)} ${f(ry)} 0 0 0 ${f(e.cx - rx)} ${f(top + ry)}H${f(x0)}Z`;
};
/** The lash: an ink line on the lid's edge, with the body colour under it, so a shut eye is one clear dark line across
 *  the hole at any size, never a faint white slit. It rides on the lid's transform and fades in only as the lid
 *  passes 0.52 (drowsy stays open-eyed). */
export const LASH_W = 0.075;
/** Asleep, the lid stops here: the lash line then crosses the hole at its full width. */
export const SLEEP_LID = 0.66;
export const lashD = (e: { cx: number; cy: number }) => {
  const y = e.cy - HOLE.h / 2 + LASH_W / 2 - 0.006;
  const x0 = e.cx - HOLE.w * 0.62;
  const x1 = e.cx + HOLE.w * 0.62;
  return `M${f(x0)} ${f(y)}Q${f(e.cx)} ${f(y + 0.05)} ${f(x1)} ${f(y)}`;
};
/** The body colour under the lash: from the lid's edge to below the hole. */
export const lashFillRect = (e: { cx: number; cy: number }) => ({ x: e.cx - HOLE.w, y: e.cy - HOLE.h / 2 + 0.01, w: HOLE.w * 2, h: HOLE.h + 0.1 });
/** Lash opacity for a lid: none to 0.52, full from 0.63. */
export const lashOpacity = (lid: number) => {
  const t = Math.max(0, Math.min(1, (lid - 0.52) / 0.11));
  return Math.round(t * t * (3 - 2 * t) * 100) / 100;
};
/** The most a lid ever closes: a closed eye always leaves its lid line, so a face never goes blank. */
export const LID_SHUT = 0.9;

/** A face: lids 0 open to 1 shut, lid tilt (degrees, left eye; positive tips the inner end down), cheek 0 to 0.7, eye
 *  scale, pupil offset (H) and pupil size (0 hides them). */
export type Face = { lidL: number; lidR: number; tilt: number; arch: number; cheek: number; scale: number; px: number; py: number; pk: number };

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
  | "melted"
  | "huh"
  | "tickled"
  | "held"
  | "landed";

type FacePart = Partial<Omit<Face, "lidL" | "lidR">> & { lid?: number; lidL?: number; lidR?: number };

/** CREW-LIFE.md states sketch, by name. Every glad face hides the pupils, so the cheek's arch reads as a smile and
 *  never as a block peeking over a wall. Lids slant: down toward the middle for determined, up for worried. */
export const EXPRESSIONS: Record<Expression, FacePart> = {
  neutral: {},
  pleased: { lid: 0.12, arch: 1, cheek: 0.6 },
  happy: { lid: 0.1, arch: 1, cheek: 0.64, scale: 1.08 },
  petted: { lid: 0.22, arch: 1, cheek: 0.6 },
  melted: { lid: 0.24, arch: 1, cheek: 0.5, scale: 1.04 },
  surprised: { lid: 0, scale: 1.16, pk: 1.04 },
  startled: { lid: 0, scale: 1.18, pk: 0.96 },
  determined: { lid: 0.36, tilt: 22 },
  focused: { lid: 0.16 },
  drowsy: { lid: 0.5, py: 0.03 },
  asleep: { lid: SLEEP_LID, pk: 0 },
  worried: { lid: 0.26, tilt: -22, scale: 1.06, py: -0.03 },
  tickled: { lid: 0.18, arch: 1, cheek: 0.6 },
  held: { scale: 1.1, py: 0.03 },
  huh: { lid: 0, scale: 1.1, py: -0.02 },
  landed: { lid: 0.2 },
};

/** Rest stances (CREW-LIFE.md 1.3): told apart by stance and timing, not only colour. */
export type Stance = { sy: number; roll: number; px: number; py: number; lid: number };
export const STANCE: Record<CrewKind, Stance> = {
  closer: { sy: 1, roll: 0, px: 0, py: 0, lid: 0 },
  counter: { sy: 1.035, roll: 0, px: 0, py: -0.03, lid: 0 },
  chaser: { sy: 1, roll: 0, px: -0.03, py: 0, lid: 0 },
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
    tilt: x.tilt ?? 0,
    arch: x.arch ?? 0,
    cheek: x.cheek ?? 0,
    scale: x.scale ?? 1,
    px: x.px ?? (rest ? st.px : 0),
    py: x.py ?? (rest ? st.py : 0),
    pk: x.pk ?? 1,
  };
}

const r3 = (n: number) => Math.round(n * 1000) / 1000;

/** The four transforms of one eye, as SVG transform strings. Used by the server body and every engine frame. k is the
 *  eye's side (-1 left, 1 right); tilt is mirrored for the right eye. */
export function eyeTransforms(e: { cx: number; cy: number; k?: number }, lid: number, cheek: number, scale: number, px: number, py: number, pk: number, tilt = 0, arch = 0) {
  const s = r3(scale);
  const l = Math.max(0, Math.min(LID_SHUT, lid));
  const a = r3(tilt * (e.k ?? -1) * -1);
  const top = r3(e.cy - HOLE.h / 2);
  return {
    // a rising cheek tucks the pupils away with it: a glad face never shows pupils peeking over a cheek, and the eye
    // never empties before the cheek is up
    pupil: `translate(${r3(e.cx + px)} ${r3(e.cy + py)}) scale(${r3(pk * (1 - Math.max(0, Math.min(1, (cheek - 0.08) / 0.34))))})`,
    scale: `matrix(${s} 0 0 ${s} ${r3(e.cx * (1 - s))} ${r3(e.cy * (1 - s))})`,
    lid: `translate(0 ${r3(l * HOLE.h)})` + (a ? ` rotate(${a} ${r3(e.cx)} ${top})` : ""),
    cheek: `translate(0 ${r3(-Math.max(0, cheek) * HOLE.h)})`,
    arch: archTransform(e, l, arch),
  };
}

/** The arch rides on the lid and opens by stretching sideways about the eye's centre line. */
export function archTransform(e: { cx: number }, lid: number, arch: number) {
  const a = Math.max(0, Math.min(1, arch));
  const sx = r3(1 + 3 * (1 - a) * (1 - a));
  return `matrix(${sx} 0 0 1 ${r3(e.cx * (1 - sx))} ${r3(Math.max(0, Math.min(LID_SHUT, lid)) * HOLE.h)})`;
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
