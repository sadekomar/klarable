// Klarable device: the course. React-free engine (ES module, no dependencies).
// Port of the R14 world engine (concepts/R14-world/build/lib.mjs wall()), same numbers, same checks.
// Copy to apps/website/src/components/brand/wall.js (with wall.d.ts). Spec: device/README.md.
//
// wall(o) returns geometry only; colours are token names (see TONE), so the caller decides whether
// they become CSS variables (website) or hex (static SVG). Throws on a sliver or a bad count.

export const SPEC = { ratio: 1.9, joint: 0.10, todayLast: true };

/** Corner radii as fractions of the course height h: near-square at h >= 32, the crew's softer corners below. */
export const cornersFor = (h) => (h >= 32 ? [0.06, 0.03] : [0.20, 0.08]);
/** Mortar joint (bed and perpends): 0.10 h, never under 1.5 px, and 2 px below h 20. */
export const jointFor = (h, f = SPEC.joint) => Math.max(f * h, h < 20 ? 2 : 1.5);

/** Token names used by the engine. */
export const TONE = { face1: 'stone-300', face2: 'stone-400', mortar: 'stone-500', today: 'sky-400', line: 'stone-600', missed: 'coral-500' };

const f2 = (n) => +n.toFixed(2);
/** One unit: rounded top corners rt*h, foot corners rb*h, circular arcs. */
export function unitPath(x, y, w, h, rtF = 0.2, rbF = 0.08) {
  const rt = Math.min(rtF * h, w / 2), rb = Math.min(rbF * h, w / 2);
  return `M${f2(x + rt)} ${f2(y)}H${f2(x + w - rt)}A${f2(rt)} ${f2(rt)} 0 0 1 ${f2(x + w)} ${f2(y + rt)}V${f2(y + h - rb)}A${f2(rb)} ${f2(rb)} 0 0 1 ${f2(x + w - rb)} ${f2(y + h)}H${f2(x + rb)}A${f2(rb)} ${f2(rb)} 0 0 1 ${f2(x)} ${f2(y + h - rb)}V${f2(y + rt)}A${f2(rt)} ${f2(rt)} 0 0 1 ${f2(x + rt)} ${f2(y)}Z`;
}

/** Deterministic batch choice: real blocks come in batches, so faces vary a little (two stones). */
export function hash(a, b, s = 0) {
  let x = (Math.imul(a + 7, 374761393) + Math.imul(b + 13, 668265263) + Math.imul(s + 1, 1442695041)) | 0;
  x = Math.imul(x ^ (x >>> 13), 1274126177);
  return ((x ^ (x >>> 16)) >>> 0) / 4294967295;
}

/**
 * Lay a wall.
 * o.W        width in px (ignored for count walls)
 * o.h        course height in px
 * o.rows     full courses below today's course
 * o.today    units laid in the top (today's) course, or null for a plain wall (pattern, no today)
 * o.count    count wall: n whole units per course, every unit one day, toothed ends
 * o.stack    stack bond (data walls: columns line up); default running bond
 * o.line     mason's line from today's last unit to the end of the run (default true when today is set)
 * o.seed     batch pattern seed
 * o.mono     one face tone only
 * Returns { W, H, h, j, uw, step, ratio, mortar: [{x,y,w,h}], units: [{x,y,w,h,row,col,today,sky,half,tone,d}], line }
 * Rules enforced: no piece shorter than half a unit (throws); only the LAST unit of the top course is Sky.
 */
export function wall(o) {
  const h = o.h, j = jointFor(h, o.joint ?? SPEC.joint);
  let uw = (o.ratio ?? SPEC.ratio) * h, W = o.W ?? 0;
  const [rtF, rbF] = cornersFor(h);
  if (o.count) W = o.count * (uw + j) - j + (o.stack ? 0 : (uw + j) / 2);
  else if (o.stack) { const n = Math.max(1, Math.round((W + j) / (uw + j))); uw = (W - (n - 1) * j) / n; }
  else { const st = uw + j, m = Math.max(0, Math.round((W - uw) / (st / 2))); uw = (W - (m * j) / 2) / (1 + m / 2); }
  const step = uw + j, hasToday = o.today != null, nRows = (o.rows ?? 0) + (hasToday ? 1 : 0);
  const H = nRows * (h + j) - (nRows ? 0 : 0);
  const units = [], mortar = []; let line = null;
  for (let r = 0; r < nRows; r++) {
    const y = r * (h + j), fromBottom = nRows - 1 - r, isToday = hasToday && r === 0;
    const odd = fromBottom % 2;
    let pieces = [];
    if (o.count) { const x0 = odd && !o.stack ? step / 2 : 0; for (let k = 0; k < o.count; k++) pieces.push([x0 + k * step, x0 + k * step + uw]); }
    else { let x = o.stack || !odd ? 0 : -step / 2; while (x < W - 0.5) { pieces.push([Math.max(0, x), Math.min(W, x + uw)]); x += step; } }
    for (const [a, b] of pieces) if (b - a < uw / 2 - j / 2 - 0.01) throw new Error(`sliver ${(b - a).toFixed(1)} px < half a unit in course ${fromBottom}`);
    if (isToday) pieces = pieces.slice(0, o.today);
    if (!pieces.length) continue;
    const mx0 = pieces[0][0], mx1 = pieces[pieces.length - 1][1], top = r === 0 ? y + rtF * h : y;
    mortar.push({ x: f2(mx0), y: f2(top), w: f2(mx1 - mx0), h: f2(y + h + j - top) });
    pieces.forEach(([x0, x1], col) => {
      const w = x1 - x0;
      const sky = isToday && (!(o.todayLast ?? SPEC.todayLast) || col === pieces.length - 1);
      const tone = sky ? TONE.today : o.mono ? TONE.face1 : (hash(fromBottom, col, o.seed ?? 3) < 0.5 ? TONE.face1 : TONE.face2);
      units.push({ x: x0, y, w, h, row: fromBottom, col, today: isToday, sky, half: w < uw * 0.75, tone, d: unitPath(x0, y, w, h, rtF, rbF) });
    });
    if (isToday && o.line !== false) {
      const lx = mx1 + j, lw = Math.max(1, +(h * 0.022).toFixed(2)), end = o.lineTo ?? W;
      if (lx < end) line = { x1: f2(lx), x2: f2(end), y: f2(y + lw / 2), width: lw, tick: { x: f2(end - Math.max(3, h * 0.05)), y: f2(y - Math.max(2, h * 0.05)), w: f2(Math.max(3, h * 0.05)), h: f2(Math.max(6, h * 0.3)) } };
    }
  }
  const skyCount = units.filter((u) => u.sky).length;
  if (hasToday && (o.todayLast ?? SPEC.todayLast) && skyCount !== 1) throw new Error(`today must be exactly one Sky unit, got ${skyCount}`);
  return { W, H, h, j, uw, step, ratio: uw / h, mortar, units, line };
}

/** A count wall of `days` whole units: full courses of `perCourse`, today's partial course on top. */
export function countWall({ days, perCourse, h, seed }) {
  const rows = Math.floor((days - 1) / perCourse), today = days - rows * perCourse;
  const w = wall({ h, rows, today, count: perCourse, seed });
  if (w.units.length !== days) throw new Error(`count wall has ${w.units.length} units, expected ${days}`);
  return w;
}

/** The divider: three units in a mortar bed, the last one Sky. */
export const divider = (h = 14) => wall({ h, rows: 0, today: 3, count: 3, stack: true, line: false });

/**
 * Serialise to an SVG string. colour(token) maps a token name to a CSS value:
 * the default gives var(--color-<token>), so the SVG follows tokens.css; pass a hex map for static files.
 */
export function toSvg(w, { colour = (t) => `var(--color-${t})`, title } = {}) {
  const st = (t) => `style="fill:${colour(t)}"`;
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${f2(w.W)} ${f2(w.H)}" width="${f2(w.W)}" height="${f2(w.H)}" role="img" aria-label="${title ?? 'Courses of blocks'}">`;
  if (title) s += `<title>${title}</title>`;
  for (const m of w.mortar) s += `<rect x="${m.x}" y="${m.y}" width="${m.w}" height="${m.h}" ${st(TONE.mortar)}/>`;
  for (const u of w.units) s += `<path d="${u.d}" ${st(u.tone)}/>`;
  if (w.line) { const L = w.line; s += `<path d="M${L.x1} ${L.y}H${L.x2}" style="stroke:${colour(TONE.line)};fill:none" stroke-width="${L.width}"/><rect x="${L.tick.x}" y="${L.tick.y}" width="${L.tick.w}" height="${L.tick.h}" ${st(TONE.line)}/>`; }
  return s + '</svg>';
}
