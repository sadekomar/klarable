// Crew v3 geometry: four masonry units (Closer block, Counter pier, Chaser kerb, Planner lintel) drawn as flat
// extruded profiles with see-through eye cores, rotated rigidly (orthographic). Ported from the research
// generator (scratchpad research/crew-v3/crew.py). All lengths in H (the Closer's height = 1); model y is up.
// Pure functions, no DOM: the server render, the still frames and the live engine all use this file.

export type CrewKind = "closer" | "counter" | "chaser" | "planner";
export type Pt = [number, number];

const D = 0.32; // depth of every unit
const FLARE = 1.3;
const EYE_D = 0.18; // the eye cores are this deep; the back opening sits inside the block, not on its far face // eye cores widen toward the back, like a hollow block's tapered cores

// ---------- shapes ----------
function fillet(pts: Pt[], radii: number[], seg: number): Pt[] {
  const out: Pt[] = [];
  const n = pts.length;
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n]!, p1 = pts[i]!, p2 = pts[(i + 1) % n]!, r = radii[i]!;
    if (r <= 0) {
      out.push(p1);
      continue;
    }
    let ax = p0[0] - p1[0], ay = p0[1] - p1[1], bx = p2[0] - p1[0], by = p2[1] - p1[1];
    const la = Math.hypot(ax, ay), lb = Math.hypot(bx, by);
    ax /= la; ay /= la; bx /= lb; by /= lb;
    const ang = Math.acos(Math.max(-1, Math.min(1, ax * bx + ay * by)));
    const t = r / Math.tan(ang / 2);
    const s: Pt = [p1[0] + ax * t, p1[1] + ay * t], e: Pt = [p1[0] + bx * t, p1[1] + by * t];
    let bisx = ax + bx, bisy = ay + by;
    const lbis = Math.hypot(bisx, bisy);
    bisx /= lbis; bisy /= lbis;
    const d = r / Math.sin(ang / 2);
    const c: Pt = [p1[0] + bisx * d, p1[1] + bisy * d];
    const a0 = Math.atan2(s[1] - c[1], s[0] - c[0]);
    let da = Math.atan2(e[1] - c[1], e[0] - c[0]) - a0;
    while (da > Math.PI) da -= 2 * Math.PI;
    while (da < -Math.PI) da += 2 * Math.PI;
    for (let k = 0; k <= seg; k++) {
      const aa = a0 + (da * k) / seg;
      out.push([c[0] + r * Math.cos(aa), c[1] + r * Math.sin(aa)]);
    }
  }
  return out;
}
const rrect = (cx: number, cy: number, w: number, h: number, r: number, seg: number) =>
  fillet([[cx - w / 2, cy - h / 2], [cx + w / 2, cy - h / 2], [cx + w / 2, cy + h / 2], [cx - w / 2, cy + h / 2]], [r, r, r, r], seg);
function stadium(cx: number, cy: number, w: number, h: number, seg = 12): Pt[] {
  const r = w / 2, pts: Pt[] = [];
  for (let k = 0; k <= seg; k++) { const a = (Math.PI * k) / seg; pts.push([cx + r * Math.cos(a), cy + h / 2 - r + r * Math.sin(a)]); }
  for (let k = 0; k <= seg; k++) { const a = Math.PI - 0.5 + ((Math.PI + 1.0) * k) / seg; pts.push([cx + r * Math.cos(a), cy - h / 2 + r + r * Math.sin(a)]); }
  return pts;
}
function slash(cx: number, cy: number, w: number, h: number, lean: number, r: number, seg: number): Pt[] {
  const s = (h / 2) * Math.tan((lean * Math.PI) / 180);
  return fillet([[cx - w / 2 - s, cy - h / 2], [cx + w / 2 - s, cy - h / 2], [cx + w / 2 + s, cy + h / 2], [cx - w / 2 + s, cy + h / 2]], [r, r, r, r], seg);
}
function halfmoon(cx: number, cy: number, w: number, seg = 16): Pt[] {
  const r = w / 2, pts: Pt[] = [];
  for (let k = 0; k <= seg; k++) { const a = Math.PI - 0.5 + ((Math.PI + 1.0) * k) / seg; pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); }
  return pts;
}

// ---------- colour ----------
function hexToHsl(hex: string): [number, number, number] {
  const n = parseInt(hex.slice(1), 16);
  const r = ((n >> 16) & 255) / 255, g = ((n >> 8) & 255) / 255, b = (n & 255) / 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2;
  if (max === min) return [0, 0, l];
  const d = max - min, s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  const h = max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [h / 6, s, l];
}
function hslToHex(h: number, s: number, l: number) {
  const f = (n: number) => {
    const k = (n + h * 12) % 12, a = s * Math.min(l, 1 - l);
    return Math.round((l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1))) * 255).toString(16).padStart(2, "0");
  };
  return `#${f(0)}${f(8)}${f(4)}`;
}
const shade = (hex: string, dl: number) => { const [h, s, l] = hexToHsl(hex); return hslToHex(h, s, Math.max(0, l + dl)); };

// ---------- the four members ----------
export type Member = {
  fill: string; side: string; wall: string;
  W: number; Ht: number;
  profile: (seg: number) => Pt[];
  eyes: (seg: number) => Pt[][];
};
const R = 0.12;
const m = (fill: string, rest: Omit<Member, "fill" | "side" | "wall">): Member => ({ fill, side: shade(fill, -0.1), wall: shade(fill, -0.2), ...rest });

export const MEMBERS: Record<CrewKind, Member> = {
  closer: m("#2D6AA3", {
    W: 1.15, Ht: 1.0,
    profile: (s) => rrect(0, 0.5, 1.15, 1.0, R, s),
    eyes: (s) => [rrect(-0.235, 0.53, 0.3, 0.17, 0.06, s), rrect(0.235, 0.53, 0.3, 0.17, 0.06, s)],
  }),
  counter: m("#F3B23E", {
    W: 0.8, Ht: 1.3,
    profile: (s) => fillet(
      [[-0.37, 0], [0.37, 0], [0.37, 0.1], [0.33, 0.1], [0.33, 1.14], [0.4, 1.14], [0.4, 1.3], [-0.4, 1.3], [-0.4, 1.14], [-0.33, 1.14], [-0.33, 0.1], [-0.37, 0.1]],
      [0.05, 0.05, 0.02, 0.03, 0.03, 0.02, 0.06, 0.06, 0.02, 0.03, 0.03, 0.02], Math.max(2, Math.round(s / 2))),
    eyes: () => [stadium(-0.135, 0.8, 0.16, 0.3), stadium(0.135, 0.8, 0.16, 0.3)],
  }),
  chaser: m("#C45439", {
    W: 1.4, Ht: 0.62,
    profile: (s) => fillet([[-0.7, 0], [0.7, 0], [0.7, 0.3], [0.4, 0.62], [-0.7, 0.62]], [R, 0.08, 0.06, 0.08, R], s),
    eyes: (s) => [slash(-0.04, 0.34, 0.17, 0.32, 8, 0.06, s), slash(0.22, 0.34, 0.17, 0.32, 8, 0.06, s)],
  }),
  planner: m("#7AB3E0", {
    W: 1.7, Ht: 0.5,
    profile: (s) => rrect(0, 0.25, 1.7, 0.5, 0.1, s),
    eyes: () => [halfmoon(-0.21, 0.3, 0.3), halfmoon(0.21, 0.3, 0.3)],
  }),
};

// ---------- expressions: eye holes reshaped by clamping their points ----------
export type Face = {
  lid: number; // 0 open .. 0.9 closed (top flattened down by this share of eye height)
  tilt: number; // lid tilt: + raises the outer end (worried uses -)
  cheek: number; // 0 .. 0.65: bottom pushed up into an arch (pleased, happy)
  scale: number; // eye scale (surprised > 1)
  fu: number; fv: number; // eye slide in the face plane (gaze), in H
  blink: number; // 0 open .. 1 closed: the eye closes from both edges
  flip: number; // 0 or 1: turn the eye upside down (the Planner's half-moons become smiling arches)
};
export type Expression = "neutral" | "pleased" | "happy" | "focused" | "worried" | "determined" | "surprised" | "drowsy" | "asleep";
export const EXPRESSIONS: Record<Expression, Partial<Face>> = {
  neutral: {},
  pleased: { cheek: 0.34, scale: 1.06 },
  happy: { cheek: 0.58, scale: 1.14 },
  focused: { lid: 0.28, tilt: 0 },
  worried: { lid: 0.18, tilt: -0.22 },
  determined: { lid: 0.36, tilt: 0.34 },
  surprised: { scale: 1.16 },
  drowsy: { lid: 0.58, tilt: -0.08 },
  asleep: { lid: 0.88 },
};
export const NEUTRAL_FACE: Face = { lid: 0, tilt: 0, cheek: 0, scale: 1, fu: 0, fv: 0, blink: 0, flip: 0 };
/** Per-member faces where the shared one doesn't suit the eye shape (slashes and half-moons can't take an arch). */
export const EXPRESSIONS_BY_KIND: Partial<Record<CrewKind, Partial<Record<Expression, Partial<Face>>>>> = {
  planner: { neutral: { scale: 1.06, fv: 0.015 }, pleased: { flip: 1, scale: 1.06, cheek: 0 }, happy: { flip: 1, scale: 1.15, fv: 0.03, cheek: 0 }, surprised: { scale: 1.28, fv: 0.03 } },
  chaser: { pleased: { cheek: 0.4, scale: 1.08 }, happy: { cheek: 0.55, scale: 1.12, fv: 0.02 }, determined: { lid: 0.2, tilt: 0.22, scale: 1.08 }, worried: { lid: 0.2, tilt: -0.22, scale: 0.95, fv: -0.015 }, surprised: { scale: 1.3 } },
  counter: { pleased: { cheek: 0.35, scale: 1.08 }, happy: { cheek: 0.5, scale: 1.12, fv: 0.02 } },
};
export function faceFor(kind: CrewKind, e: Expression): Face {
  return { ...NEUTRAL_FACE, ...EXPRESSIONS[e], ...(EXPRESSIONS_BY_KIND[kind]?.[e] ?? {}) };
}

function shapeEye(eye: Pt[], face: Face, side: -1 | 1): Pt[] {
  let minx = Infinity, maxx = -Infinity, miny = Infinity, maxy = -Infinity;
  for (const [x, y] of eye) { if (x < minx) minx = x; if (x > maxx) maxx = x; if (y < miny) miny = y; if (y > maxy) maxy = y; }
  const cx = (minx + maxx) / 2, cy = (miny + maxy) / 2, w = maxx - minx, h = maxy - miny;
  const lidY = maxy - Math.min(0.9, face.lid) * h;
  const cheekH = Math.min(0.65, face.cheek) * h;
  return eye.map(([x0, yIn]) => {
    const y0 = face.flip > 0.5 ? cy - (yIn - cy) : yIn;
    const x = cx + (x0 - cx) * face.scale;
    let y = cy + (y0 - cy) * face.scale;
    const u = Math.max(-1, Math.min(1, (x - cx) / (w / 2))); // -1 .. 1 across the eye
    // the lid: a line across the top, tilted (outer end up for +tilt)
    const lineY = lidY + face.tilt * h * 0.5 * u * side;
    if (face.lid > 0 || face.tilt !== 0) y = Math.min(y, Math.max(lineY, miny + h * 0.06));
    // the cheek: an arch pushing the bottom edge up
    if (cheekH > 0) y = Math.max(y, Math.min(miny + cheekH * (1 - 0.35 * u * u), maxy - h * 0.08));
    // the blink: top and bottom close toward a line a little below the middle, keeping a hairline gap
    let xx = x;
    if (face.blink > 0) {
      // squash the whole (shaped) eye toward a line a little below the middle, so it keeps its shape as it closes
      const b = face.blink, mid = miny + h * 0.42;
      y = mid + (y - mid) * Math.max(0.07, 1 - b);
      xx = cx + (x - cx) * (1 + 0.06 * b);
    }
    return [xx + face.fu, y + face.fv] as Pt;
  });
}

// ---------- pose and projection ----------
export type Pose = { yaw: number; pitch: number; roll: number; tx: number; ty: number; sy: number };
export const REST_POSE: Pose = { yaw: 0, pitch: 0, roll: 0, tx: 0, ty: 0, sy: 1 };
export type Lod = { seg: number };

export type Built = { side: string; face: string; wall: string; see: string[]; back: string[]; top: number; footX: number; bounds: [number, number, number, number] };

const DEG = Math.PI / 180;
const f = (n: number) => (Math.round(n * 1000) / 1000).toString();
const poly = (pts: Pt[]) => {
  let d = "";
  for (let i = 0; i < pts.length; i++) d += (i ? "L" : "M") + f(pts[i]![0]) + " " + f(pts[i]![1]);
  return d + "Z";
};

const cache = new Map<string, { prof: Pt[]; eyes: Pt[][] }>();
function base(kind: CrewKind, seg: number) {
  const k = kind + seg;
  let c = cache.get(k);
  if (!c) { const mm = MEMBERS[kind]; c = { prof: mm.profile(seg), eyes: mm.eyes(seg).map((e) => resample(e, 64)) }; cache.set(k, c); }
  return c;
}

/** Even points along a closed outline, so lids and cheek arches bend straight edges instead of tearing at corners. */
function resample(pts: Pt[], n: number): Pt[] {
  const seg: number[] = [];
  let total = 0;
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i]!, b = pts[(i + 1) % pts.length]!;
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]);
    seg.push(l); total += l;
  }
  const out: Pt[] = [];
  let i = 0, acc = 0;
  for (let k = 0; k < n; k++) {
    const d = (k / n) * total;
    while (i < seg.length - 1 && acc + seg[i]! < d) { acc += seg[i]!; i++; }
    const a = pts[i]!, b = pts[(i + 1) % pts.length]!, t = seg[i]! ? (d - acc) / seg[i]! : 0;
    out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
  }
  return out;
}

/** Build the four path layers for a member in a pose with a face. Output in model units (y up, H = 1):
 *  side (back silhouette and sides), face (front), wall (eye tunnels), see (front holes) and back (back holes,
 *  used as a clip so only the see-through part is cut away). */
export function build(kind: CrewKind, pose: Pose, face: Face, lod: Lod = { seg: 6 }): Built {
  const mm = MEMBERS[kind];
  const { prof, eyes } = base(kind, lod.seg);
  const cyw = Math.cos(pose.yaw * DEG), syw = Math.sin(pose.yaw * DEG);
  const cp = Math.cos(pose.pitch * DEG), sp = Math.sin(pose.pitch * DEG);
  const mid = mm.Ht / 2;
  // 3D rotate about the unit's centre, then (squash, roll) about the foot, then translate
  const proj3 = (x: number, y0: number, z: number): Pt => {
    const y = y0 - mid;
    const x1 = x * cyw + z * syw, z1 = -x * syw + z * cyw;
    const y2 = y * cp - z1 * sp;
    return [x1, y2 + mid];
  };
  const back = prof.map(([x, y]) => proj3(x, y, -D / 2));
  const front = prof.map(([x, y]) => proj3(x, y, D / 2));
  // foot: lowest point of the silhouette, for roll and squash
  let footY = Infinity, minx = Infinity, maxx = -Infinity, top = -Infinity;
  for (const p of back.concat(front)) { if (p[1] < footY) footY = p[1]; if (p[0] < minx) minx = p[0]; if (p[0] > maxx) maxx = p[0]; }
  const footX = (minx + maxx) / 2;
  const sx = Math.pow(pose.sy, -0.6), cr = Math.cos(pose.roll * DEG), sr = Math.sin(pose.roll * DEG);
  const T = ([x, y]: Pt): Pt => {
    const dx = (x - footX) * sx, dy = (y - footY) * pose.sy;
    const rx = dx * cr - dy * sr, ry = dx * sr + dy * cr;
    const out: Pt = [footX + rx + pose.tx, footY + ry + pose.ty];
    if (out[1] > top) top = out[1];
    return out;
  };
  const B = back.map(T), F = front.map(T);
  let side = poly(B);
  for (let i = 0; i < prof.length; i++) {
    const j = (i + 1) % prof.length;
    side += poly([B[i]!, B[j]!, F[j]!, F[i]!]);
  }
  const see: string[] = [], backHoles: string[] = [];
  let wall = "";
  eyes.forEach((e, i) => {
    const sideSign = (i === 0 ? -1 : 1) as -1 | 1;
    const shaped = shapeEye(e, face, sideSign);
    // The back opening is the open eye (no lid, cheek or blink), so an expression only reshapes the front hole and
    // never fills the eye with wall colour.
    const open = shapeEye(e, { ...face, lid: 0, tilt: 0, cheek: 0, blink: 0 }, sideSign);
    let cx = 0, cy = 0;
    for (const [x, y] of open) { cx += x; cy += y; }
    cx /= open.length; cy /= open.length;
    const fp = poly(shaped.map(([x, y]) => T(proj3(x, y, D / 2))));
    see.push(fp);
    wall += fp;
    backHoles.push(poly(open.map(([x, y]) => T(proj3(cx + (x - cx) * FLARE, cy + (y - cy) * FLARE, D / 2 - EYE_D)))));
  });
  let bx0 = Infinity, bx1 = -Infinity, by0 = Infinity;
  for (const p of B.concat(F)) { if (p[0] < bx0) bx0 = p[0]; if (p[0] > bx1) bx1 = p[0]; if (p[1] < by0) by0 = p[1]; }
  return { side, face: poly(F), wall, see, back: backHoles, top, footX: footX + pose.tx, bounds: [bx0, by0, bx1, top] };
}
