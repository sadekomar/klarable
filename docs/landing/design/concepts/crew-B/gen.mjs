// Crew concept B sketches. Generates SVGs from the canonical crew geometry (brand/handoff/crew/svg/crew-neutral.svg):
// 1.90:1 body, 0.20 H top corners, 0.08 H foot corners, option 14 eye holes (evenodd), plain round ink pupils r 0.1045,
// 0.10 H bed, three flecks. Website greys (globals.css, Omar 2 Dec: white, no cream).
import fs from "node:fs";
import path from "node:path";

const OUT = process.argv[2];
const ROOT = process.argv[3];
fs.mkdirSync(OUT, { recursive: true });

const C = {
  ground: "#FFFFFF", ground2: "#F6F7F8", line: "#E7E7E5",
  s300: "#E7E7E4", s400: "#D1D1CD", s500: "#B3B3AE", s600: "#8C8C87",
  ink: "#1D2B45", ink2: "#5B6475", sky: "#7AB3E0", deep: "#2D6AA3", sun: "#F3B23E", coral: "#E6775A",
};
const MEMBER = { closer: C.s400, counter: C.sun, planner: C.deep, chaser: C.coral };
const SANS = "IBM Plex Sans, sans-serif";
const MONO = "IBM Plex Mono, monospace";
let uid = 0;
const f = (n) => +n.toFixed(4);

// Rounded rect path with separate top and foot radii.
function rr(x0, y0, x1, y1, rt, rb) {
  return `M${f(x0)},${f(y0 + rt)} Q${f(x0)},${f(y0)} ${f(x0 + rt)},${f(y0)} H${f(x1 - rt)} Q${f(x1)},${f(y0)} ${f(x1)},${f(y0 + rt)} V${f(y1 - rb)} Q${f(x1)},${f(y1)} ${f(x1 - rb)},${f(y1)} H${f(x0 + rb)} Q${f(x0)},${f(y1)} ${f(x0)},${f(y1 - rb)} Z`;
}
// One eye hole. cx centre; lid 0 (open) .. 1 (slit); cheek 0 .. 1 pushes the foot up into an arch (pleased).
function eyeHole(cx, lid = 0, cheek = 0) {
  const top0 = -0.6628, bot = -0.22, wT = 0.372, wB = 0.354;
  const top = top0 + (bot - 0.06 - top0) * lid;
  const xl = cx - wT / 2, xr = cx + wT / 2, bl = cx - wB / 2, br = cx + wB / 2;
  const rt = Math.min(0.04, (bot - top) / 3), rb = Math.min(0.084, (bot - top) / 2.2);
  if (cheek > 0) {
    const lift = 0.16 * cheek; // arch height
    return `M${f(xl)},${f(top + rt)} Q${f(xl)},${f(top)} ${f(xl + rt)},${f(top)} H${f(xr - rt)} Q${f(xr)},${f(top)} ${f(xr)},${f(top + rt)} L${f(br)},${f(bot - 0.02)} Q${f(cx)},${f(bot - lift * 2)} ${f(bl)},${f(bot - 0.02)} Z`;
  }
  return `M${f(xl)},${f(top + rt)} Q${f(xl)},${f(top)} ${f(xl + rt)},${f(top)} H${f(xr - rt)} Q${f(xr)},${f(top)} ${f(xr)},${f(top + rt)} L${f(br)},${f(bot - rb)} Q${f(br)},${f(bot)} ${f(br - rb)},${f(bot)} H${f(bl + rb)} Q${f(bl)},${f(bot)} ${f(bl)},${f(bot - rb)} Z`;
}
/**
 * A crew block standing on its bed. (x, y) = bottom centre of the block (top of the bed), h = block height in px.
 * o.state: neutral | focused | pleased | drowsy | asleep | pointed (eyes shut, joint line) | blank (laid unit, no face)
 * o.gaze: [dx, dy] pupil offset in H.
 */
const SHIPPED = {};
for (const st of ["neutral", "focused", "pleased", "drowsy", "thinking", "offline"]) {
  const src = fs.readFileSync(path.join(ROOT, `brand/handoff/crew/svg/crew-${st}.svg`), "utf8");
  const body = src.match(/fill-rule="evenodd"\s+d="([^"]+)"/)[1];
  const pupils = [...src.matchAll(/style="fill:#1d2b45"\s+d="([^"]+)"/g)].map((m) => m[1]);
  SHIPPED[st] = { body, pupils };
}
/**
 * A crew block standing on its bed, drawn from the shipped crew SVGs (body with eye holes cut, pupils behind).
 * (x, y) = bottom centre of the block (top of the bed), h = block height in px.
 * o.state: neutral | focused | pleased | drowsy | thinking | asleep | pointed (eyes shut, struck joint) | blank (laid unit)
 * o.gaze: [dx, dy] extra pupil offset in H (pupils sit behind the body, so they only show through the holes).
 */
function block(x, y, h, o = {}) {
  const fill = o.fill ?? C.s400, state = o.state ?? "neutral", gaze = o.gaze ?? [0, 0];
  const bed = o.bed === false ? "" : `<rect x="-0.95" y="0" width="1.9" height="0.1" fill="${o.bedFill ?? C.s500}"/>`;
  const plain = rr(-0.95, -1, 0.95, 0, 0.2, 0.08);
  let d = plain, pupils = "", extra = "";
  const key = state === "asleep" ? "offline" : state;
  if (SHIPPED[key]) {
    d = SHIPPED[key].body;
    if (state !== "asleep")
      pupils = `<g transform="translate(${gaze[0]},${gaze[1]})">${SHIPPED[key].pupils.map((p) => `<path d="${p}" fill="${C.ink}"/>`).join("")}</g>`;
  }
  if (state === "pointed")
    for (const cx of [-0.24, 0.24]) extra += `<rect x="${f(cx - 0.17)}" y="-0.27" width="0.34" height="0.035" rx="0.0175" fill="${C.s500}"/>`;
  const flecks = h >= 40 && state !== "blank" && !o.noFlecks
    ? `<circle cx="-0.64" cy="-0.78" r="0.026" fill="${C.s500}"/><circle cx="0.7" cy="-0.34" r="0.022" fill="${C.s500}"/><circle cx="0.34" cy="-0.86" r="0.017" fill="${C.s500}"/>`
    : "";
  const tf = `translate(${f(x)},${f(y)}) scale(${f(h)})${o.squash ? ` scale(${1 + o.squash},${1 - o.squash})` : ""}`;
  return `<g transform="${tf}">${bed}${pupils}<path fill="${fill}" fill-rule="evenodd" d="${d}"/>${flecks}${extra}</g>`;
}
// A plain wall unit (laid block, no face): top-left at (x,y), size w x h.
function unit(x, y, w, h, fill = C.s300, r = 0.06) {
  const rt = h >= 32 ? 0.06 * h : 0.2 * h, rb = h >= 32 ? 0.03 * h : 0.08 * h;
  return `<path d="${rr(x, y, x + w, y + h, rt * (r / 0.06), rb)}" fill="${fill}"/>`;
}
function hole(x, y, w, h) {
  return `<rect x="${x + 1}" y="${y + 1}" width="${w - 2}" height="${h - 2}" rx="${h * 0.06}" fill="none" stroke="${C.coral}" stroke-width="2" stroke-dasharray="6 5"/>`;
}
// Running-bond wall. Returns {svg, top}. courses x per course; last laid unit is Sky.
function wall(x0, yBase, width, h, courses, o = {}) {
  // Running bond, snapped to whole units: even courses are n full units, odd courses start and end on a half-bat.
  const j = 0.1 * h, uw = 1.9 * h;
  const n = Math.max(1, Math.round((width + j) / (uw + j)));
  const W = n * (uw + j) - j, half = (uw - j) / 2;
  let s = "";
  const units = [];
  for (let c = 0; c < courses; c++) {
    const y = yBase - (c + 1) * (h + j);
    s += `<rect x="${x0}" y="${y + h}" width="${W}" height="${j}" fill="${C.s500}"/>`;
    if (c % 2 === 0) for (let i = 0; i < n; i++) units.push({ c, xa: x0 + i * (uw + j), y, w: uw });
    else {
      units.push({ c, xa: x0, y, w: half });
      for (let i = 0; i < n - 1; i++) units.push({ c, xa: x0 + half + j + i * (uw + j), y, w: uw });
      units.push({ c, xa: x0 + W - half, y, w: half });
    }
  }
  const limit = Math.min(o.limit ?? units.length, units.length);
  units.slice(0, limit).forEach((u, i) => {
    const isLast = i === limit - 1 && o.sky !== false;
    const fill = isLast ? C.sky : (o.alt && ((Math.imul(i + 17, 2654435761) >>> 0) % 11) < 2 ? C.s400 : C.s300);
    if (o.holes?.includes(i)) s += hole(u.xa, u.y, u.w, h);
    else s += unit(u.xa, u.y, u.w, h, fill);
  });
  return { svg: s, last: units[limit - 1], units, W };
}
const T = (x, y, str, o = {}) =>
  `<text x="${x}" y="${y}" font-family="${o.mono ? MONO : SANS}" font-size="${o.size ?? 15}" font-weight="${o.weight ?? 400}" fill="${o.fill ?? C.ink}" text-anchor="${o.anchor ?? "start"}"${o.ls ? ` letter-spacing="${o.ls}"` : ""}>${str}</text>`;
const svgDoc = (w, h, body, title) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" font-family="${SANS}"><title>${title}</title><rect width="${w}" height="${h}" fill="${C.ground}"/>${body}</svg>\n`;
const note = (x, y, str) => T(x, y, str, { mono: true, size: 12, fill: C.ink2 });
const wordmark = (x, y, w) => {
  const src = fs.readFileSync(path.join(ROOT, "brand/handoff/logo/klarable-wordmark.svg"), "utf8");
  const inner = src.replace(/^[\s\S]*?<\/title>/, "").replace(/<!--[\s\S]*?-->/g, "").replace(/<\/svg>\s*$/, "");
  const h = (w * 740) / 3766.8;
  return `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 -730 3766.8 740" fill="${C.ink}">${inner}</svg>`;
};
const save = (name, w, h, body, title) => fs.writeFileSync(path.join(OUT, name), svgDoc(w, h, body, title));

// ---------- 01 the cast ----------
{
  let b = T(48, 64, "The crew is the report.", { size: 30, weight: 600 });
  b += T(48, 96, "Four parts of a daily site report, four units. Same body, same face, own colour, own job.", { size: 16, fill: C.ink2 });
  const cast = [
    ["counter", "Counter", "Manpower and equipment", "26 on site · crane, pump", [0.05, 0.06]],
    ["closer", "Closer", "Work done, photos, sent by", "Blockwork L7 · 11 photos", [0, 0.04]],
    ["chaser", "Chaser", "Delays and open issues", "Crane stopped 11:00 to 14:00", [0.07, 0]],
    ["planner", "Planner", "Tomorrow's plan", "Pour slab L8, 07:00", [0, -0.06]],
  ];
  cast.forEach(([k, name, job, status, gaze], i) => {
    const cx = 150 + i * 270;
    b += block(cx, 300, 92, { fill: MEMBER[k], gaze, state: k === "chaser" ? "focused" : "neutral" });
    b += T(cx - 88, 360, name, { size: 18, weight: 600 });
    b += T(cx - 88, 384, job, { size: 14, fill: C.ink2 });
    b += `<rect x="${cx - 88}" y="400" width="176" height="28" rx="6" fill="${C.ground2}"/>`;
    b += T(cx - 80, 419, status, { mono: true, size: 11.5 });
  });
  // the sky unit
  b += `<line x1="48" y1="478" x2="1112" y2="478" stroke="${C.line}"/>`;
  b += unit(64, 520, 175, 92, C.sky);
  b += `<rect x="64" y="612" width="175" height="9" fill="${C.s500}"/>`;
  b += T(270, 546, "Not a member: today's report, sent.", { size: 18, weight: 600 });
  b += T(270, 572, "When the four parts are in and the engineer sends, they are laid as one unit.", { size: 14, fill: C.ink2 });
  b += T(270, 594, "It is Sky until the next working day, then it turns stone. It never has a face.", { size: 14, fill: C.ink2 });
  b += note(270, 624, "Sky = today. Never a character, never text.");
  save("01-cast.svg", 1160, 660, b, "Crew B: the cast");
}

// ---------- 02 states and the setting sequence ----------
{
  let b = T(48, 60, "States. The eyes are holes; every expression is a hole too.", { size: 22, weight: 600 });
  const st = [
    ["neutral", "Awake", "looks at you", [0, 0]],
    ["focused", "On it", "eyes on the work", [-0.06, 0.05]],
    ["pleased", "Done", "cheeks cut the foot", [0, 0]],
    ["thinking", "Weighing it", "nothing here yet", [0, 0]],
    ["drowsy", "Late", "site closing", [0, 0]],
    ["asleep", "Asleep", "a slit, no pupil", [0, 0]],
  ];
  st.forEach(([s, a, d, g], i) => {
    const cx = 110 + i * 180;
    b += block(cx, 220, 70, { state: s, gaze: g });
    b += T(cx - 66, 270, a, { size: 16, weight: 600 });
    b += note(cx - 66, 292, d);
  });
  b += `<line x1="48" y1="336" x2="1112" y2="336" stroke="${C.line}"/>`;
  b += T(48, 380, "Setting: how an awake unit becomes a laid one (about 900 ms, once, at Sent).", { size: 18, weight: 600 });
  const seq = [
    [{ state: "neutral", gaze: [0, 0.06] }, "1 · lowered into the course", "420 ms, lands level"],
    [{ state: "drowsy" }, "2 · lids come down", "160 ms"],
    [{ state: "pointed" }, "3 · eyes pointed shut", "a struck joint, 200 ms"],
    [{ state: "blank", fill: C.s300 }, "4 · laid", "joint fades; a unit like the rest"],
  ];
  seq.forEach(([o, a, d], i) => {
    const cx = 150 + i * 270;
    b += block(cx, 520, 78, o);
    b += T(cx - 74, 570, a, { size: 14, weight: 600 });
    b += note(cx - 74, 592, d);
    if (i < 3) b += `<path d="M${cx + 95},480 h40 m-8,-6 l8,6 l-8,6" fill="none" stroke="${C.s600}" stroke-width="1.5"/>`;
  });
  b += note(48, 640, "Pointing is the mason's last pass on a joint. The face is finished like good work, never cracked or filled.");
  save("02-states.svg", 1160, 670, b, "Crew B: states and setting");
}

// ---------- 03 hero ----------
{
  const W = 1440, H = 820;
  let b = `<rect x="0" y="0" width="${W}" height="64" fill="${C.ground}"/><line x1="0" y1="64" x2="${W}" y2="64" stroke="${C.line}"/>`;
  b += wordmark(48, 24, 116);
  ["How it works", "Pricing", "Questions", "About"].forEach((l, i) => (b += T(880 + i * 92 + (i > 0 ? 18 : 0), 38, l, { size: 14, fill: C.ink2 })));
  b += `<rect x="1232" y="16" width="160" height="34" rx="12" fill="${C.ink}"/>` + T(1312, 38, "Book a demo", { size: 14, fill: "#fff", anchor: "middle", weight: 500 });
  b += T(120, 200, "Your site engineers send the", { size: 56, weight: 600, ls: "-1.1" });
  b += T(120, 262, "daily report. You read it by", { size: 56, weight: 600, ls: "-1.1" });
  b += T(120, 324, "evening.", { size: 56, weight: 600, ls: "-1.1" });
  ["Klarable Field is a daily site report app for construction and", "contracting companies. Your site engineers fill it in on their", "phones. You get one PDF per site, with the engineer's name", "and send time on it."]
    .forEach((l, i) => (b += T(120, 380 + i * 28, l, { size: 19, fill: C.ink2 })));
  b += `<rect x="120" y="510" width="250" height="52" rx="12" fill="${C.ink}"/>` + T(245, 542, "Book a 30-minute demo", { size: 16, fill: "#fff", anchor: "middle", weight: 500 });
  b += T(394, 542, "See a sample daily report", { size: 16, fill: C.deep });
  b += note(120, 600, "Available in Egypt now");
  // wall strip and pdf
  const wx = 790, wy = 760, h = 34;
  const wl = wall(wx, wy, 560, h, 3, { limit: 999, sky: false, alt: true });
  b += wl.svg;
  // PDF standing on the strip
  const px = 890, pw = 350, ph = 430, py = wy - 3 * (h + 3.4) - ph;
  b += `<rect x="${px + 6}" y="${py + 8}" width="${pw}" height="${ph}" rx="2" fill="${C.s300}"/>`;
  b += `<rect x="${px}" y="${py}" width="${pw}" height="${ph}" rx="2" fill="#fff" stroke="${C.line}"/>`;
  b += T(px + 24, py + 40, "Daily site report", { size: 17, weight: 600 });
  b += T(px + 24, py + 62, "Tower B, New Cairo · Wednesday 3 Dec", { size: 12, mono: true, fill: C.ink2 });
  const rows = [["Manpower", "26 on site", C.sun], ["Equipment", "Tower crane, pump", C.sun], ["Work done", "Blockwork L7", C.s400], ["Delays", "Crane 11:00 to 14:00", C.coral], ["Tomorrow", "Pour slab L8, 07:00", C.deep]];
  rows.forEach(([k, v, c], i) => {
    const y = py + 96 + i * 46;
    b += `<rect x="${px + 24}" y="${y - 12}" width="6" height="18" rx="1" fill="${c}"/>`;
    b += T(px + 40, y + 2, k, { size: 13, weight: 600 });
    b += T(px + 140, y + 2, v, { size: 12, mono: true });
    b += `<line x1="${px + 24}" y1="${y + 18}" x2="${px + pw - 24}" y2="${y + 18}" stroke="${C.line}"/>`;
  });
  b += `<rect x="${px + 24}" y="${py + 336}" width="130" height="64" rx="2" fill="${C.s300}"/>`;
  b += T(px + 172, py + 360, "Sent by Eng. Hany", { size: 12, mono: true });
  b += T(px + 172, py + 380, "17:42", { size: 12, mono: true });
  // today's sky unit lowered onto the top course, the closer awake beside it, eyes on the pdf
  const topY = wy - 3 * (h + 3.4);
  b += `<g opacity="0.35">${unit(1262, topY - h - 26, 1.9 * h, h, C.sky)}</g>`;
  b += `<path d="M1294,${topY - 22} v10 m-5,-5 l5,5 l5,-5" stroke="${C.s600}" fill="none" stroke-width="1.2"/>`;
  b += unit(1262, topY - h - 3.4, 1.9 * h, h, C.sky);
  b += `<rect x="1262" y="${topY - 3.4}" width="${1.9 * h}" height="3.4" fill="${C.s500}"/>`;
  b += block(845, topY - 3.4, 30, { state: "focused", gaze: [0.07, 0.02], bedFill: C.s500 });
  b += note(790, wy + 30, "Sample company and invented data.");
  // callouts
  b += note(1262, topY - h - 60, "today, lowered");
  b += note(1262, topY - h - 44, "once, 420 ms");
  b += note(790, wy + 50, "one block awake, 30 px, on the top course, eyes on the report");
  save("03-hero.svg", W, H, b, "Crew B: hero");
}

// ---------- 04 the report is laid course by course ----------
{
  const W = 1440, H = 760;
  let b = T(80, 90, "What goes into a daily site report.", { size: 40, weight: 600, ls: "-0.6" });
  b += T(80, 128, "A daily site report records one site's day: who worked, with what, what got done, what stopped work, and tomorrow's plan.", { size: 18, fill: C.ink2 });
  // the course: three parts laid (no faces), the Chaser being lowered into its slot, the Planner's slot still empty
  const cx0 = 80, cy = 420, uh = 60, uw = 1.9 * uh, j = 6;
  const fills = [C.sun, C.s400, C.coral];
  b += `<rect x="${cx0}" y="${cy + uh}" width="${5 * uw + 4 * j}" height="${j}" fill="${C.s500}"/>`;
  fills.forEach((c, i) => (b += unit(cx0 + i * (uw + j), cy, uw, uh, c)));
  b += hole(cx0 + 3 * (uw + j), cy, uw, uh);
  b += `<rect x="${cx0 + 4 * (uw + j)}" y="${cy}" width="${uw}" height="${uh}" rx="3" fill="none" stroke="${C.s500}" stroke-width="1.5" stroke-dasharray="3 4"/>`;
  const chX = cx0 + 3 * (uw + j) + uw / 2;
  b += block(chX, cy - 34, uh, { fill: C.coral, state: "focused", gaze: [0, 0.06], bed: false });
  b += `<path d="M${chX},${cy - 26} v18 m-6,-6 l6,6 l6,-6" stroke="${C.s600}" fill="none" stroke-width="1.4"/>`;
  b += note(cx0, cy + uh + 36, "laid parts have no faces · the part being added is awake, eyes on its slot");
  b += note(cx0, cy + uh + 56, "the empty slot is tomorrow's plan · Send stays off until the course is full");
  // one-line clock under it, times from the sample day only
  const times = [["07:10", "Manpower, 26"], ["10:20", "Work done"], ["11:00", "Crane stopped"], ["13:30", "Riser test fails"], ["17:42", "Tomorrow, sent"]];
  const ly = 650;
  b += `<path d="M80,${ly} H880" stroke="${C.ink}" stroke-width="1.5"/>`;
  times.forEach(([t, l], i) => {
    const x = 80 + i * 190 + 20, past = i < 3, now = i === 3;
    b += `<circle cx="${x}" cy="${ly}" r="${now ? 6 : 4}" fill="${past || now ? C.ink : "#fff"}" stroke="${C.ink}" stroke-width="1.5"/>`;
    b += T(x, ly + 28, t, { mono: true, size: 13, anchor: "middle", fill: now ? C.ink : C.ink2 });
    b += T(x, ly + 48, l, { size: 13, anchor: "middle", fill: C.ink2 });
  });
  b += note(80, ly - 18, "scroll selects the time; it does not scrub");
  // the pdf mirroring the course
  const px = 980, py = 190, pw = 380, ph = 330;
  b += `<rect x="${px}" y="${py}" width="${pw}" height="${ph}" rx="2" fill="#fff" stroke="${C.line}"/>`;
  b += T(px + 22, py + 36, "Tower B, New Cairo", { size: 15, weight: 600 });
  const prow = [["Manpower", "26 on site", C.sun, 1], ["Work done", "Blockwork L7", C.s400, 1], ["Delays", "Crane 11:00 to 14:00", C.coral, 1], ["Issues", "Riser test, level 3", C.coral, 2], ["Tomorrow", "", C.deep, 0]];
  prow.forEach(([k, v, c, on], i) => {
    const y = py + 76 + i * 48;
    b += `<rect x="${px + 22}" y="${y - 12}" width="6" height="18" rx="1" fill="${on ? c : C.line}"/>`;
    b += T(px + 38, y + 2, k, { size: 13, weight: 600, fill: on ? C.ink : C.s600 });
    if (on === 1) b += T(px + 140, y + 2, v, { size: 12, mono: true });
    else if (on === 2) b += T(px + 140, y + 2, v, { size: 12, mono: true, fill: C.ink2 }) + `<rect x="${px + 272}" y="${y - 10}" width="1.5" height="15" fill="${C.ink}"/>`;
    else b += `<rect x="${px + 140}" y="${y - 8}" width="120" height="10" rx="2" fill="${C.ground2}"/>`;
  });
  b += `<path d="M${chX + uw / 2 + 16},${cy - 60} C 760,${cy - 60} 820,${py + 268} ${px - 10},${py + 268}" stroke="${C.s600}" fill="none" stroke-width="1.2" stroke-dasharray="2 4"/>`;
  b += note(px, py + ph + 26, "the PDF row and the unit are one object, coloured by part");
  save("04-report-course.svg", W, H, b, "Crew B: the report is laid course by course");
}

// ---------- 05 sent ----------
{
  const W = 1160, H = 560;
  let b = T(48, 60, "Sent: four parts become one unit.", { size: 22, weight: 600 });
  const frames = ["1 · the course is full, Send turns on", "2 · Send: the Closer hops, the rest set", "3 · settled: one unit, Sky, on the wall"];
  frames.forEach((t, i) => (b += note(48 + i * 380, 470, t)));
  const h = 36, uw = 1.9 * h, g = 5;
  const order = ["counter", "closer", "chaser", "planner"];
  order.forEach((k, i) => (b += block(48 + uw / 2 + i * (uw + g), 400, h, { fill: MEMBER[k], gaze: [0, 0.03] })));
  order.forEach((k, i) => {
    const x = 428 + uw / 2 + i * (uw + g);
    if (k === "closer") {
      b += block(x, 320, h, { fill: MEMBER[k], state: "pleased", bed: false });
      b += `<rect x="${x - uw / 2}" y="400" width="${uw}" height="${0.1 * h}" fill="${C.s500}"/>`;
      for (let a = 0; a < 7; a++) {
        const ang = (-160 + a * 23.3) * (Math.PI / 180), r0 = 46, r1 = 62, cy = 300;
        b += `<line x1="${f(x + r0 * Math.cos(ang))}" y1="${f(cy + r0 * Math.sin(ang))}" x2="${f(x + r1 * Math.cos(ang))}" y2="${f(cy + r1 * Math.sin(ang))}" stroke="${C.ink}" stroke-width="2.5" stroke-linecap="round"/>`;
      }
    } else b += block(x, 400, h, { fill: MEMBER[k], state: "pointed" });
  });
  const w3 = wall(808, 403, 300, 26, 3, { sky: false });
  b += w3.svg;
  const top = 403 - 3 * (26 + 2.6);
  b += unit(808 + w3.W - 1.9 * 26, top - 26 - 2.6, 1.9 * 26, 26, C.sky) + `<rect x="${808 + w3.W - 1.9 * 26}" y="${top - 2.6}" width="${1.9 * 26}" height="2.6" fill="${C.s500}"/>`;
  b += T(808, 250, "Report sent. 17:42", { mono: true, size: 15 });
  b += note(48, 520, "Burst lines as in the shipped crew-sent pose. No confetti, no props. The words are Klarable's, in mono, beside it.");
  save("05-sent.svg", W, H, b, "Crew B: the Sent moment");
}

// ---------- 06 owner ----------
{
  const W = 1160, H = 600;
  let b = T(48, 64, "See which sites have sent today's report. Before anyone asks.", { size: 24, weight: 600 });
  const px = 120, py = 110, pw = 640, ph = 400;
  b += `<rect x="${px}" y="${py}" width="${pw}" height="${ph}" rx="12" fill="${C.ground2}"/>`;
  b += T(px + 28, py + 44, "Wednesday 3 Dec", { size: 15, weight: 600 }) + T(px + pw - 28, py + 44, "4 of 5 sites sent", { size: 13, mono: true, anchor: "end" });
  const sites = [["Villa 12, Sheikh Zayed", "16:58", 1], ["Warehouse 3, Sokhna", "17:15", 1], ["Office block, Obour", "17:30", 1], ["Tower B, New Cairo", "17:42", 1], ["Clinic fit-out, Maadi", "Not sent", 0]];
  sites.forEach(([s, t, ok], i) => {
    const y = py + 80 + i * 60;
    b += `<rect x="${px + 20}" y="${y}" width="${pw - 40}" height="48" rx="8" fill="#fff"/>`;
    b += ok ? unit(px + 36, y + 14, 38, 20, i === 3 ? C.sky : C.s300) : hole(px + 36, y + 14, 38, 20);
    b += T(px + 90, y + 30, s, { size: 14 });
    b += T(px + pw - 40, y + 30, t, { size: 12.5, mono: true, anchor: "end", fill: ok ? C.ink : C.coral });
  });
  const ry = py + 80 + 4 * 60;
  b += `<rect x="${px + pw - 210}" y="${ry + 10}" width="80" height="28" rx="8" fill="${C.ink}"/>` + T(px + pw - 170, ry + 29, "Remind", { size: 13, fill: "#fff", anchor: "middle" });
  // chaser outside panel, on its own bed, looking at the hole
  b += block(880, 476, 56, { fill: C.chaser ?? C.coral, state: "focused", gaze: [-0.08, 0.05] });
  b += note(800, 520, "outside the panel, never on the data");
  b += note(800, 540, "press Remind: one crouch and hop toward the row,");
  b += note(800, 558, "then back to rest. No face inside the panel.");
  save("06-owner.svg", W, H, b, "Crew B: owner's evening");
}

// ---------- 07 wall of days and the close ----------
{
  const W = 1440, H = 640;
  let b = T(80, 80, "Every daily site report, kept by site and date.", { size: 34, weight: 600, ls: "-0.5" });
  const h = 26, base = 520;
  const w = wall(0, base, W, h, 9, { alt: true });
  const lim = w.units.length - 7;
  const w2 = wall(0, base, W, h, 9, { alt: true, limit: lim });
  b += w2.svg;
  const L = w2.last;
  // string line with slight sag across the top course
  const sy = L.y - 6;
  b += `<path d="M0,${sy} Q${W / 2},${sy + 5} ${W},${sy}" stroke="${C.ink}" stroke-width="0.8" fill="none"/>`;
  b += note(80, base + 34, "Tower B, sample project: one block per working day. Fridays are not in the wall; they are not missed days.");
  // the closer, asleep, on the top course next to today's unit (close variant)
  b += block(L.xa + L.w + 4 + 1.9 * h / 2 + 10, L.y + h, h, { state: "asleep" });
  b += note(L.xa - 40, L.y - 26, "today · Sky");
  b += note(L.xa + L.w + 60, L.y - 26, "close only: the Closer asleep");
  save("07-wall.svg", W, H, b, "Crew B: wall of days");
}

// ---------- 08 dial ----------
{
  const W = 1160, H = 560;
  let b = T(48, 60, "Drag the day: sun and shade on one site, the crew as the scale.", { size: 22, weight: 600 });
  // ground, units, sun arc
  const gy = 330;
  b += `<line x1="80" y1="${gy}" x2="1080" y2="${gy}" stroke="${C.s500}" stroke-width="1.5"/>`;
  b += `<path d="M200,${gy} A380,220 0 0 1 960,${gy}" fill="none" stroke="${C.line}" stroke-width="1.5" stroke-dasharray="3 5"/>`;
  const t = (13.5 - 7) / 11; // 13:30, a time from the sample day
  const ang = Math.PI * (1 - t), sx = 580 + 380 * Math.cos(ang), sy = gy - 220 * Math.sin(ang);
  b += `<circle cx="${sx}" cy="${sy}" r="14" fill="${C.sun}"/>`;
  // a short wall with shadow cast away from the sun
  const wx = 470, h = 22;
  const w = wall(wx, gy, 220, h, 4, { sky: false });
  const top = gy - 4 * (h + 2.2);
  const dir = Math.cos(ang) > 0 ? -1 : 1, len = 40 + 220 * Math.abs(Math.cos(ang));
  const edge = dir < 0 ? wx : wx + w.W;
  b += `<path d="M${edge},${gy} L${edge + dir * len},${gy} L${edge + dir * len * 0.8},${gy + 22} L${edge},${gy + 22} Z" fill="${C.s300}"/>`;
  b += w.svg;
  b += block(wx + 40, top, h, { state: "focused", gaze: [0.06, -0.08] });
  // dial track
  const tx = 120, tw = 920, ty = 430;
  b += `<rect x="${tx}" y="${ty - 3}" width="${tw}" height="6" rx="3" fill="${C.line}"/>`;
  const hx = (hr) => tx + ((hr - 7) / 11) * tw;
  b += `<rect x="${hx(11)}" y="${ty - 3}" width="${hx(14) - hx(11)}" height="6" fill="${C.coral}"/>`;
  for (let hr = 7; hr <= 18; hr++) {
    b += `<line x1="${hx(hr)}" y1="${ty + 10}" x2="${hx(hr)}" y2="${ty + (hr % 3 === 0 ? 20 : 16)}" stroke="${C.s600}"/>`;
    if (hr % 3 === 1 || hr === 18) b += T(hx(hr), ty + 38, `${String(hr).padStart(2, "0")}:00`, { mono: true, size: 12, anchor: "middle", fill: C.ink2 });
  }
  const kx = tx + t * tw;
  b += `<rect x="${kx - 3}" y="${ty - 16}" width="6" height="32" rx="3" fill="${C.ink}"/>`;
  b += T(kx, ty - 26, "13:30", { mono: true, size: 13, anchor: "middle" });
  b += note(hx(11), ty - 12, "crane stopped");
  b += note(120, 510, "DialKit feel: 6 px touch slop, pan-y, snaps to the sample day's five times, value in mono, arrow keys step by 15 min.");
  save("08-dial.svg", W, H, b, "Crew B: drag the day");
}

// ---------- 09 bento: made for real sites ----------
{
  const W = 1200, H = 620;
  let b = T(48, 64, "Made for real sites: one tile, one part, one member at rest.", { size: 22, weight: 600 });
  const tiles = [
    [48, 100, 560, 230, "counter", "Count by trade", "steel fixers 8 · carpenters 6 · masons 7 · labourers 5"],
    [628, 100, 524, 230, "chaser", "Delays stay open until closed", "Crane stopped 11:00 to 14:00 · open"],
    [48, 350, 360, 230, "closer", "Photos inside the report", "11 photos"],
    [428, 350, 360, 230, "planner", "Tomorrow, in one line", "Pour slab L8, 07:00 · pump booked"],
    [808, 350, 344, 230, null, "One PDF per site", "Tower B, New Cairo · 3 pages"],
  ];
  tiles.forEach(([x, y, w, h, k, ttl, data], ti) => {
    b += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${C.ground2}"/>`;
    b += T(x + 24, y + 40, ttl, { size: 17, weight: 600 });
    b += `<rect x="${x + 24}" y="${y + 60}" width="${w - 48}" height="40" rx="8" fill="#fff"/>`;
    b += T(x + 36, y + 85, data, { mono: true, size: 12 });
    if (k) b += block(x + w - 60, y + h - 26, 28, { fill: MEMBER[k], state: ti === 0 ? "focused" : "asleep", gaze: [-0.07, -0.02], noFlecks: true });
  });
  b += note(48, 606, "One member awake at a time: the tile under the pointer (here, Count by trade), or the one in view on a phone. The rest rest.");
  save("09-bento.svg", W, H, b, "Crew B: made for real sites");
}

// ---------- 10 footer ----------
{
  const W = 1440, H = 360;
  let b = `<rect width="${W}" height="${H}" fill="${C.ground}"/>`;
  const h = 40, y = 250;
  b += `<rect x="80" y="${y}" width="${W - 80}" height="4" fill="${C.s500}"/>`;
  for (let i = 0; i < 9; i++) b += unit(80 + i * (1.9 * h + 4), y - h, 1.9 * h, h, i === 8 ? C.sky : C.s300);
  b += wordmark(80, y - h - 80, 360);
  b += `<path d="M${80 + 9 * (1.9 * h + 4)},${y - h - 6} Q1100,${y - h - 2} ${W},${y - h - 6}" stroke="${C.ink}" stroke-width="0.8" fill="none"/>`;
  b += note(80, y + 40, "The wordmark stands on one course. The string line runs on past the last block: the next day is still to come.");
  save("10-footer.svg", W, H, b, "Crew B: footer");
}

console.log("ok", fs.readdirSync(OUT).filter((n) => n.endsWith(".svg")).length);
