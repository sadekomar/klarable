// Generator for the CREW-LIFE.md state sketches. Run: node gen.mjs (writes states.svg and cast.svg next to it), then
// render the PNGs with headless Chrome (see ../frames/shoot.sh). v1 states first; "later" states sit behind the tuning panel.
// The body follows brand/handoff/crew/README.md: 1.90:1, top corners 0.20 H, foot corners 0.08 H, option 14 holes
// (0.38 x 0.54 H, gap 0.10 H, flat lid at 0.18 H), ink pupils r 0.1045 H, stone-500 bed 0.10 H. Colours are the live
// site's tokens. Sketches only: lids and cheeks are drawn in body colour over the hole, which reads the same on white.
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const INK = "#1D2B45", BED = "#CBD3DE", SUN = "#F3B23E", LINE = "#E7E7E5", TEXT2 = "#556176", SKY = "#7AB3E0", CORAL5 = "#E6775A";
const MEMBER = { closer: "#2D6AA3", counter: "#F3B23E", chaser: "#C45439", planner: "#7AB3E0" }; // the live site's colours; the Planner keeps the live light blue
const H = 60; // block height in px for the sketch
const f = (n) => Math.round(n * 100) / 100;

function rr(x, y, w, h, rt, rb) {
  return `M${f(x + rt)} ${f(y)}H${f(x + w - rt)}Q${f(x + w)} ${f(y)} ${f(x + w)} ${f(y + rt)}V${f(y + h - rb)}Q${f(x + w)} ${f(y + h)} ${f(x + w - rb)} ${f(y + h)}H${f(x + rb)}Q${f(x)} ${f(y + h)} ${f(x)} ${f(y + h - rb)}V${f(y + rt)}Q${f(x)} ${f(y)} ${f(x + rt)} ${f(y)}Z`;
}

/** One block. s: { lid, cheek, px, py, scale, slit, sy, roll, lidL, lidR, dizzy } in H units. */
function block(cx, foot, color, s = {}, id = "b") {
  const { lid = 0, cheek = 0, px = 0, py = 0, scale = 1, sy = 1, roll = 0, lidL, lidR, noPupil = false } = s;
  const W = 1.9 * H, top = foot - H * 0.9; // body is 0.9 H tall above a 0.1 H bed in this sketch
  const bodyH = H * 0.9;
  const x0 = cx - W / 2;
  const holeW = 0.38 * H * scale, holeH = 0.54 * H * scale, gap = 0.10 * H;
  const hy = top + 0.18 * H - (scale - 1) * 0.27 * H;
  const holes = [-1, 1].map((k) => ({ x: cx + k * (gap / 2 + 0.19 * H) - holeW / 2, y: hy, k }));
  // Pupils sit behind the body and show only through the holes; a mask cuts each hole below its lid line and
  // keeps the cheek arch, so every expression is still a hole, as in the shipped files.
  const holeD = (h) => rr(h.x, h.y, holeW, holeH, 0.04 * H, 0.084 * H);
  let defs = `<mask id="${id}m" maskUnits="userSpaceOnUse" x="${f(x0 - 10)}" y="${f(top - 10)}" width="${f(W + 20)}" height="${f(H + 20)}"><rect x="${f(x0 - 10)}" y="${f(top - 10)}" width="${f(W + 20)}" height="${f(H + 20)}" fill="#fff"/>`;
  let pupils = "";
  holes.forEach((h, i) => {
    const l = (h.k < 0 ? lidL : lidR) ?? lid;
    defs += `<clipPath id="${id}l${i}"><rect x="${f(h.x - 1)}" y="${f(h.y + holeH * l)}" width="${f(holeW + 2)}" height="${f(holeH * (1 - l) + 1)}"/></clipPath>`;
    defs += `<path d="${holeD(h)}" fill="#000" clip-path="url(#${id}l${i})"/>`;
    if (cheek > 0) defs += `<ellipse cx="${f(h.x + holeW / 2)}" cy="${f(h.y + holeH + holeH * 0.55 - holeH * cheek)}" rx="${f(holeW * 0.62)}" ry="${f(holeH * 0.55)}" fill="#fff"/>`;
    const pr = 0.1045 * H * Math.min(scale, 1.1);
    if (!noPupil) pupils += `<circle cx="${f(h.x + holeW / 2 + px * H)}" cy="${f(h.y + holeH / 2 + py * H)}" r="${f(pr)}" fill="${INK}"/>`;
  });
  defs += `</mask>`;
  const bodyD = rr(x0, top, W, bodyH, 0.2 * H, 0.08 * H);
  const bed = `<rect x="${f(x0)}" y="${f(foot - 0.1 * H)}" width="${f(W)}" height="${f(0.1 * H)}" fill="${BED}"/>`;
  const t = `translate(${f(cx)} ${f(foot)}) rotate(${roll}) scale(${f(Math.pow(sy, -0.6))} ${sy}) translate(${f(-cx)} ${f(-foot)})`;
  return `<defs>${defs}</defs><g transform="${t}">${pupils}<path d="${bodyD}" fill="${color}" mask="url(#${id}m)"/>${bed}</g>`;
}

const label = (x, y, t, size = 12, color = INK, anchor = "middle") =>
  `<text x="${x}" y="${y}" font-family="IBM Plex Mono, ui-monospace, monospace" font-size="${size}" fill="${color}" text-anchor="${anchor}">${t}</text>`;
const mote = (x, y, r = 2.6, c = BED, o = 1) => `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="${c}" opacity="${o}"/>`;
/** The brick heart: five tiny units laid in running bond, in coral-500. */
function heart(x, y, u = 9) {
  const h = u / 1.9, j = 1.2, rows = [[-1, 0, 1, 2].map((k) => k - 0.5), [-0.5, 0.5, 1.5].map((k) => k - 0.5), [0.5 - 0.5]];
  const coords = [[-1.5, -0.5], [0.5, 1.5], [-1, 0, 1], [-0.5, 0.5], [0]];
  let out = "";
  coords.forEach((row, r) => row.forEach((k) => { out += `<rect x="${f(x + k * (u + j) - u / 2)}" y="${f(y + r * (h + j))}" width="${u}" height="${f(h)}" rx="1" fill="${CORAL5}"/>`; }));
  return out;
}

/** The live site's sparkle (Prop kind="sparkle"): the one pet reward. */
const sparkle = (x, y, r = 9) => `<path d="M${x} ${y - r}Q${x + r * 0.18} ${y - r * 0.18} ${x + r} ${y}Q${x + r * 0.18} ${y + r * 0.18} ${x} ${y + r}Q${x - r * 0.18} ${y + r * 0.18} ${x - r} ${y}Q${x - r * 0.18} ${y - r * 0.18} ${x} ${y - r}Z" fill="${SUN}"/>`;

// ---------- sheet 1: states ----------
const cells = [
  ["neutral", "v1 · rest, pupils centred", {}],
  ["attentive", "v1 · pupils lead to the pointer", { px: 0.06, py: -0.04 }],
  ["invitation", "v1 · leans in, nuzzles", { px: 0.06, py: -0.03, roll: 3, cheek: 0.3 }],
  ["petted", "v1 · happy-closed, lean in", { lid: 0.3, cheek: 0.64, roll: -3, sy: 0.985, noPupil: true }, "pet"],
  ["poked x1", "v1 · surprised, then pleased", { scale: 1.16 }],
  ["poked x4", "v1 · huff: eyes away", { lid: 0.34, px: 0.08 }],
  ["drowsy", "v1 · lid 0.58", { lid: 0.58 }],
  ["asleep", "v1 · slit, slumped", { lid: 0.88, sy: 0.97, roll: 2, noPupil: true }, "z"],
  ["waking", "v1 · one eye first", { lidL: 0.88, lidR: 0.2 }],
  ["startled", "v1 · a scroll flick", { scale: 1.16, sy: 0.9 }],
  ["sent", "v1 · hop and stomp, happy", { cheek: 0.5, scale: 1.12, py: -0.06 }, "burst"],
  ["worried", "v1 · the late site", { lid: 0.16, scale: 1.08, px: 0.07, py: -0.02 }],
  ["held", "later · dangling", { scale: 1.1, roll: 9, sy: 1.06, py: 0.03 }],
  ["tickled", "later · squeezed, wiggle", { lid: 0.36, cheek: 0.6, roll: 4, sy: 1.03, noPupil: true }, "tickle"],
  ["dizzy", "later · pupils orbit", { px: 0.05, py: -0.03, lidL: 0.1, lidR: 0.25 }],
  ["landed", "later · squash held", { lid: 0.2, sy: 0.86 }, "dust"],
];
const colorsByCell = ["closer", "counter", "counter", "closer", "chaser", "chaser", "planner", "planner", "closer", "counter", "closer", "chaser", "planner", "counter", "counter", "closer"];
const CW = 200, CH = 175, COLS = 4;
let s1 = "";
cells.forEach(([name, sub, st, extra], i) => {
  const cx = (i % COLS) * CW + CW / 2, cy = Math.floor(i / COLS) * CH + 60;
  const foot = cy + 62;
  const c = MEMBER[colorsByCell[i]];
  s1 += `<rect x="${(i % COLS) * CW + 8}" y="${Math.floor(i / COLS) * CH + 8}" width="${CW - 16}" height="${CH - 16}" rx="14" fill="#F6F7F8"/>`;
  s1 += block(cx, foot, c, st, `s${i}`);
  if (extra === "pet") s1 += `<path d="M${cx + 20} ${foot - 82} q 18 -6 34 0" stroke="${TEXT2}" stroke-width="1.5" fill="none" stroke-dasharray="3 3"/>` + sparkle(cx + 64, foot - 92, 9);
  if (extra === "tickle") s1 += `<path d="M${cx - 30} ${foot + 6} l8 -6 l8 6 l8 -6 l8 6 l8 -6 l8 6" stroke="${TEXT2}" stroke-width="1.5" fill="none"/>`;
  if (extra === "dust") s1 += mote(cx - 66, foot - 4) + mote(cx - 74, foot - 12, 2) + mote(cx + 66, foot - 4) + mote(cx + 76, foot - 11, 2);
  if (extra === "row") s1 += `<rect x="${cx - 44}" y="${foot - 112}" width="88" height="14" rx="4" fill="#fff" stroke="${LINE}"/>` + label(cx, foot - 101, "26 on site", 9, TEXT2);
  if (extra === "z") s1 += label(cx + 64, foot - 64, "z", 13, TEXT2);
  if (extra === "burst") for (let k = 0; k < 7; k++) { const a = Math.PI * (1.05 + (k * 0.9) / 6); s1 += `<line x1="${f(cx + Math.cos(a) * 76)}" y1="${f(foot - 30 + Math.sin(a) * 52)}" x2="${f(cx + Math.cos(a) * 92)}" y2="${f(foot - 30 + Math.sin(a) * 64)}" stroke="${[MEMBER.counter, MEMBER.chaser, MEMBER.closer, "#8C8C87"][k % 4]}" stroke-width="2.5" stroke-linecap="round"/>`; }
  if (extra === "carry") s1 += `<rect x="${cx - 26}" y="${foot - 82}" width="52" height="${f(52 / 1.9)}" rx="2" fill="${SKY}"/>`;
  s1 += label(cx, foot + 24, name, 13) + label(cx, foot + 40, sub, 10, TEXT2);
});
const W1 = COLS * CW, H1 = Math.ceil(cells.length / COLS) * CH;
writeFileSync(join(here, "states.svg"), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W1} ${H1}" width="${W1}" height="${H1}"><rect width="100%" height="100%" fill="#fff"/>${s1}</svg>\n`);

// ---------- sheet 2: the four, side by side, with their rest temperament ----------
const cast = [
  ["closer", "Closer", "steady, proud", "w 9, z 0.80"],
  ["counter", "Counter", "eager, quick", "w 13, z 0.70"],
  ["chaser", "Chaser", "restless, keen", "w 15, z 0.65"],
  ["planner", "Planner", "dreamy, slow", "w 8, z 0.90"],
];
let s2 = "";
const poses = { closer: {}, counter: { sy: 1.035, py: -0.03 }, chaser: { roll: -3, px: 0.03 }, planner: { sy: 0.96, lid: 0.32, py: 0.04 } }; // rest stances, CREW-LIFE 1.3
cast.forEach(([k, n, t, spr], i) => {
  const cx = i * 200 + 100, foot = 120;
  s2 += block(cx, foot, MEMBER[k], poses[k], `c${i}`);
  s2 += label(cx, foot + 26, n, 13) + label(cx, foot + 42, t, 10, TEXT2) + label(cx, foot + 56, spr, 10, TEXT2);
});
// the wall course under them, with today's unit
// today's unit sits under the Closer, never next to the Planner (CREW-LIFE 1.4)
for (let k = 0; k < 13; k++) s2 += `<rect x="${k * 62 + 4}" y="186" width="58" height="${f(58 / 1.9)}" rx="2" fill="${k === 0 ? SKY : "#E4E9F0"}"/>`;
writeFileSync(join(here, "cast.svg"), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 225" width="800" height="225"><rect width="100%" height="100%" fill="#fff"/>${s2}</svg>\n`);
console.log("wrote states.svg, cast.svg");
