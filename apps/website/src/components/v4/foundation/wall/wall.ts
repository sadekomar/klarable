// The wall's geometry (PAGE.md 4). Pure: no React. Running bond, units 1.9 : 1, joints 0.1 h (never under 2 px), from
// the brand engine (components/brand/wall.js). One x-origin for every band: the left edge of the viewport, so the
// bond lines up from band to band. Courses are counted from the bottom; course 0 starts at x 0, odd courses half a
// step to the left, so every band agrees whatever its height.
import { cornersFor, unitPath } from "@/components/brand/wall";
import { tokens } from "../tokens";

export type Scale = "desktop" | "phone";

export type Geometry = {
  /** unit height */
  h: number;
  /** joint (bed and perpend) */
  j: number;
  /** unit width */
  uw: number;
  /** uw + j */
  step: number;
  /** h + j */
  course: number;
};

export const GEOMETRY: Record<Scale, Geometry> = {
  desktop: geometry(tokens.wall.desktop.h, tokens.wall.desktop.joint, tokens.wall.desktop.unit),
  phone: geometry(tokens.wall.phone.h, tokens.wall.phone.joint, tokens.wall.phone.unit),
};

function geometry(h: number, j: number, uw: number): Geometry {
  return { h, j, uw, step: uw + j, course: h + j };
}

/** How wide a band's SVG is drawn; the band clips it to the viewport. */
export const DRAW_WIDTH: Record<Scale, number> = { desktop: 2560, phone: 1024 };

/** The reference viewport each scale's server HTML is laid out for (the client re-measures). */
export const REFERENCE_VIEWPORT: Record<Scale, number> = { desktop: 1440, phone: 390 };

/** A band of `courses` courses is this tall: 2 courses are 67 px on desktop, 34 px on phones. */
export const bandHeight = (courses: number, g: Geometry) => (courses > 0 ? courses * g.course - g.j : 0);

/** x of a course's first unit; odd courses (from the bottom) start half a step to the left. */
export const courseX0 = (row: number, g: Geometry) => (row % 2 ? -g.step / 2 : 0);

/** The column in course `row` whose unit covers x (px from the band's left edge). */
export const columnAt = (x: number, row: number, g: Geometry) => Math.floor((x - courseX0(row, g)) / g.step);

/** Units of one course, left to right, covering [0, width]. */
export function coursePieces(row: number, width: number, g: Geometry) {
  const out: { col: number; x: number; w: number }[] = [];
  const x0 = courseX0(row, g);
  for (let col = 0, x = x0; x < width; col++, x += g.step) out.push({ col, x, w: g.uw });
  return out;
}

/** The brand unit path (soft top corners, tighter foot corners) at this scale. */
export function unitD(x: number, y: number, w: number, g: Geometry) {
  const [rt, rb] = cornersFor(g.h);
  return unitPath(+x.toFixed(2), +y.toFixed(2), w, g.h, rt, rb);
}

/** y of course `row` (from the bottom) in a band of `courses` courses. */
export const courseY = (row: number, courses: number, g: Geometry) => (courses - 1 - row) * g.course;
