// Frames for PAGE.md and CREW-LIFE.md (v4). Run: node gen.mjs, then shoot.sh (headless Chrome) for the PNGs.
// Writes crew-body.html (the two crew bodies next to picks/9.webp) and hero.html (the settled hero at 1366 x 768
// and 390 x 844). Drawn in code from the brand's numbers (brand/handoff/crew/README.md) and the live tokens
// (apps/website/src/app/brand/tokens.tailwind.css, globals.css). Nothing here is image-model output.
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const T = {
  ink: "#1D2B45", text2: "#556176", text3: "#7C8799", line: "#E7E7E5", panel: "#F6F7F8",
  wall: "#E4E9F0", bed: "#CBD3DE", sky: "#7AB3E0", link: "#2D6AA3",
  closer: "#2D6AA3", counter: "#F3B23E", chaser: "#C45439", planner: "#7AB3E0",
};
const f = (n) => Math.round(n * 100) / 100;
const FONT = `@font-face{font-family:Plex;src:url(../../../../../apps/website/assets/fonts/IBMPlexSans-Regular.ttf);font-weight:400}
@font-face{font-family:Plex;src:url(../../../../../apps/website/assets/fonts/IBMPlexSans-Medium.ttf);font-weight:500}
@font-face{font-family:Plex;src:url(../../../../../apps/website/assets/fonts/IBMPlexSans-SemiBold.ttf);font-weight:600}
body{margin:0;background:#fff;color:${T.ink};font-family:Plex,system-ui,sans-serif}
.mono{font-family:"IBM Plex Mono",ui-monospace,Menlo,monospace}`;

function rr(x, y, w, h, rt, rb) {
  return `M${f(x + rt)} ${f(y)}H${f(x + w - rt)}Q${f(x + w)} ${f(y)} ${f(x + w)} ${f(y + rt)}V${f(y + h - rb)}Q${f(x + w)} ${f(y + h)} ${f(x + w - rb)} ${f(y + h)}H${f(x + rb)}Q${f(x)} ${f(y + h)} ${f(x)} ${f(y + h - rb)}V${f(y + rt)}Q${f(x)} ${f(y)} ${f(x + rt)} ${f(y)}Z`;
}

/** The brand block (crew.py numbers): 1.90:1, see-through arched holes, ink pupils, a bed of 0.10 H.
 *  Rest stance per member: sy (stretch about the foot), roll (deg), lid (0..1 of the hole), py (pupil y, H). */
function block(cx, foot, H, color, s = {}) {
  const { sy = 1, roll = 0, lid = 0, px = 0, py = 0 } = s;
  const W = 1.9 * H, bodyH = 0.9 * H, top = foot - H, x0 = cx - W / 2;
  const hw = 0.38 * H, hh = 0.54 * H, gap = 0.1 * H, hy = top + 0.18 * H;
  const holes = [-1, 1].map((k) => ({ x: cx + k * (gap / 2 + hw / 2) - hw / 2, y: hy + hh * lid, h: hh * (1 - lid) }));
  const body = rr(x0, top, W, bodyH, 0.2 * H, 0.08 * H) + holes.map((o) => rr(o.x, o.y, hw, o.h, Math.min(0.04 * H, o.h / 2), Math.min(0.084 * H, o.h / 2))).join("");
  const id = `c${Math.random().toString(36).slice(2, 8)}`;
  const clips = holes.map((o, i) => `<clipPath id="${id}${i}"><rect x="${f(o.x)}" y="${f(o.y)}" width="${f(hw)}" height="${f(o.h)}"/></clipPath>`).join("");
  const pupils = holes.map((o, i) => `<circle clip-path="url(#${id}${i})" cx="${f(o.x + hw / 2 + px * H)}" cy="${f(hy + hh / 2 + py * H)}" r="${f(0.1045 * H)}" fill="${T.ink}"/>`).join("");
  const t = `translate(${f(cx)} ${f(foot)}) rotate(${roll}) scale(${f(Math.pow(sy, -0.6))} ${sy}) translate(${f(-cx)} ${f(-foot)})`;
  return `<defs>${clips}</defs><g transform="${t}"><path d="${body}" fill="${color}" fill-rule="evenodd"/>${pupils}<rect x="${f(x0)}" y="${f(foot - 0.1 * H)}" width="${f(W)}" height="${f(0.1 * H)}" fill="${T.bed}"/></g>`;
}
/** Rest stances: the same body, told apart by stance as well as colour (CREW-LIFE 1.3). */
const STANCE = {
  closer: { sy: 1, roll: 0, py: 0 },
  counter: { sy: 1.035, roll: 0, py: -0.03 },
  chaser: { sy: 1, roll: -3, px: 0.03 },
  planner: { sy: 0.96, roll: 0, lid: 0.32, py: 0.04 },
};

/** A wall course: units 1.9:1 in running bond, joints 0.1 h (min 2 px). Returns svg rects. */
function course(x0, y, n, h, { offset = 0, sky = -1, face = T.wall } = {}) {
  const u = 1.9 * h, j = Math.max(2, 0.1 * h);
  let out = "";
  for (let k = 0; k < n; k++) {
    const x = x0 + offset + k * (u + j);
    const fill = k === sky ? T.sky : face;
    out += `<rect x="${f(x)}" y="${f(y)}" width="${f(u)}" height="${f(h)}" rx="${f(Math.min(3, h * 0.08))}" fill="${fill}"/>`;
    out += `<rect x="${f(x)}" y="${f(y + h - 0.1 * h)}" width="${f(u)}" height="${f(0.1 * h)}" fill="${k === sky ? "#5C9BD0" : T.bed}"/>`;
  }
  return out;
}

// ---------- frame 1: crew bodies next to pick 9 ----------
{
  const W = 1600;
  const H = 66;
  const members = ["closer", "counter", "chaser", "planner"];
  let chosen = "";
  const foot = 150;
  members.forEach((m, i) => { chosen += block(76 + i * 152, foot, H, T[m], STANCE[m]); });
  // the course they stand on, with today's unit two units past the Planner
  const h = 20, u = 1.9 * h, j = 2;
  chosen += course(10, foot, 16, h, { sky: 15 });
  chosen += course(10, foot + h + j, 17, h, { offset: -(u + j) / 2 });
  chosen += `<text class="mono" x="${f(10 + 15 * (u + j) + u / 2)}" y="${foot - 12}" font-size="12" text-anchor="middle" fill="${T.text2}">today</text>`;
  chosen += `<line x1="${f(10 + 15 * (u + j) + u / 2)}" y1="${foot - 8}" x2="${f(10 + 15 * (u + j) + u / 2)}" y2="${foot - 1}" stroke="${T.ink}" stroke-width="1"/>`;
  const names = members.map((m, i) => `<text class="mono" x="${76 + i * 152}" y="${foot + 70}" font-size="13" text-anchor="middle" fill="${T.ink}">${m}</text><text class="mono" x="${76 + i * 152}" y="${foot + 88}" font-size="11" text-anchor="middle" fill="${T.text2}">${{ closer: "square, steady", counter: "stands tall, eyes up", chaser: "leans 3° forward", planner: "sits low, lids 0.32" }[m]}</text>`).join("");
  const html = `<!doctype html><meta charset="utf-8"><title>Crew body</title><style>${FONT}
  .wrap{width:${W}px;padding:32px;box-sizing:border-box}
  h1{font-size:28px;font-weight:600;margin:0 0 6px} p{margin:0;color:${T.text2};font-size:16px;line-height:1.5}
  .lab{font-size:13px;color:${T.text2};margin:20px 0 8px} .row{display:flex;gap:24px}
  .panel{flex:1;border:1px solid ${T.line};border-radius:24px;padding:24px;box-sizing:border-box}
  .panel h2{font-size:18px;font-weight:600;margin:0 0 4px} .crop{display:flex;gap:16px;align-items:flex-end;height:230px}
  .crop div{background-image:url(../picks/9.webp);background-repeat:no-repeat;background-size:1000px auto}
  .lose{opacity:1} .x{color:${T.chaser}} .ok{color:${T.closer}}
  </style><div class="wrap">
  <h1>Crew body: A or B, next to the live hero.</h1>
  <p>Omar, 4 Dec: "the 2D mascots that we settled on" with "the colour palette we already have". B is chosen; A is shown so you can overrule it before anything is built.</p>
  <div class="lab mono">picks/9.webp, the live hero (crew v3)</div>
  <img src="../picks/9.webp" style="width:${W - 64}px;border:1px solid ${T.line};border-radius:12px;display:block">
  <div class="row" style="margin-top:24px">
   <div class="panel"><h2>A. Live crew v3: block, pier, kerb, lintel. <span class="x mono" style="font-size:13px">not chosen</span></h2>
    <p>Four silhouettes, drawn with a 3D side. Rich, but it is crew v3, not the 2D block the brand settled on, and the lintel and the pier read as furniture next to the PDF.</p>
    <div class="crop" style="margin-top:12px">
     <div style="width:250px;height:190px;background-position:-12px -175px"></div>
     <div style="width:280px;height:150px;background-position:-712px -215px"></div>
    </div></div>
   <div class="panel"><h2>B. The brand's 2D block in the live colours. <span class="ok mono" style="font-size:13px">chosen</span></h2>
    <p>One body (crew.py: 1.90:1, see-through arches, ink pupils, mortar bed). The live colours, the Planner kept light blue. Told apart by colour, stance and timing. Today's unit is the eyeless wall unit at the end of the top course.</p>
    <svg width="700" height="250" viewBox="0 0 700 250" style="margin-top:8px">${chosen}${names}</svg>
   </div></div></div>`;
  writeFileSync(join(here, "crew-body.html"), html);
}

// ---------- frame 2: the settled hero ----------
function pdfPage(w) {
  const s = w / 420;
  const row = (k, v, sub = "") => `<div class="r"><span>${k}</span><b>${v}${sub ? `<i>${sub}</i>` : ""}</b></div>`;
  return `<div class="pdf" style="width:420px;height:594px;display:flex;flex-direction:column;transform:scale(${f(s)});transform-origin:0 0">
   <div class="ph mono"><span>Sample company</span><span>Thu 3 Dec</span></div>
   <div class="pt">Daily site report</div>
   <div class="ps"><div><b>Tower B, New Cairo</b><br><span>Thursday 3 Dec 2026</span><br><b style="font-weight:500">Sent by Eng. Hany, 17:42</b></div><div class="seal mono">Sent<br><b>17:42</b></div></div>
   ${row("Weather", "Clear; strong wind from 11:00.")}
   ${row("Manpower", "26 on site", "Steel fixers 8 · Carpenters 6 · Masons 7 · Labourers 5")}
   ${row("Equipment", "Tower crane · Concrete pump")}
   ${row("Work done", "Blockwork, level 7", "Slab formwork, level 8 · Rebar fixing, level 8")}
   ${row("Delays", "Tower crane stopped by wind, 11:00 to 14:00", "13:30 MEP pressure test failed, level 3 riser")}
   ${row("Photos", "11 photos")}
   ${row("Tomorrow", "Pour slab, level 8, 07:00. Pump booked.")}
   <div class="pf mono"><span>Sent by Eng. Hany, 17:42</span><span>Page 1 of 3</span></div></div>`;
}
const PDFCSS = `.pdf{background:#fff;border:1px solid ${T.ink};border-radius:2px;box-shadow:0 18px 40px -18px rgba(29,43,69,.35);padding:26px 26px 18px;box-sizing:border-box;font-size:12.5px}
.ph{display:flex;justify-content:space-between;color:${T.text2};font-size:11px}.pt{font-weight:600;font-size:15px;padding:4px 0 8px;border-bottom:1.5px solid ${T.ink}}
.ps{display:flex;justify-content:space-between;padding:10px 0;border-bottom:1px solid ${T.line};line-height:1.5}.ps span{color:${T.text2}}
.seal{width:64px;height:64px;border:1.5px solid ${T.ink};border-radius:50%;text-align:center;font-size:10px;line-height:1.2;padding-top:16px;box-sizing:border-box}.seal b{font-size:15px}
.r{display:grid;grid-template-columns:86px 1fr;gap:8px;padding:7px 0;border-bottom:1px solid ${T.line}}.r span{color:${T.text2}}.r b{font-weight:500}.r i{display:block;font-style:normal;font-weight:400;color:${T.text2};font-size:11.5px}
.pf{display:flex;justify-content:space-between;color:${T.text2};font-size:10.5px;padding-top:10px;border-top:1.5px solid ${T.ink};margin-top:auto}`;

function heroDesktop() {
  const Wd = 1366, Hd = 768, foot = 712, h = 32; // hero band: unit 61 x 32 px (PAGE.md 4)
  const u = 1.9 * h, j = 3;
  const n = Math.ceil(Wd / (u + j)) + 1;
  const pdfX = 836, pdfW = 400, pdfTop = foot - 566;
  const skyIdx = Math.round((pdfX + pdfW / 2 - u / 2 + 20) / (u + j));
  let wall = course(-20, foot, n, h, { sky: skyIdx });
  wall += course(-20, foot + h + j, n + 1, h, { offset: -(u + j) / 2 });
  let crew = "";
  const order = ["planner", "counter", "chaser", "closer"]; // the Closer nearest the PDF
  order.forEach((m, i) => {
    const s = { ...STANCE[m], px: 0.05 }; // all eyes to the PDF
    crew += block(170 + i * 128, foot, 52, T[m], s);
  });
  return `<div class="frame d" style="width:${Wd}px;height:${Hd}px">
   <div class="hdr"><b>Klarable</b><span>How it works</span><span>Pricing</span><span>Questions</span><span>About</span><a class="btn sm">Book a 30-minute demo</a></div>
   <div class="txt" style="left:120px;top:150px;width:600px">
    <h1>Your site engineers send the daily report. You read it by evening.</h1>
    <p class="sub">Klarable Field is a daily site report app for construction and contracting companies. Your site engineers fill it in on their phones: manpower, equipment, work done, delays and photos. You get one PDF per site, with the engineer's name and send time on it.</p>
    <div class="acts"><a class="btn">Book a 30-minute demo</a><a class="lnk">See a sample daily report</a></div>
    <div class="status">Free sample report, no email needed</div>
   </div>
   <div style="position:absolute;left:${pdfX}px;top:${pdfTop}px;width:${pdfW}px;height:566px;overflow:hidden">${pdfPage(pdfW)}</div>
   <div class="mono note" style="position:absolute;left:${pdfX}px;top:${pdfTop - 26}px">Sample company and invented data.</div>
   <svg style="position:absolute;left:0;top:0" width="${Wd}" height="${Hd}">${wall}${crew}</svg>
  </div>`;
}
function heroPhone() {
  const Wp = 390, Hp = 844, foot = 778, h = 16; // phone band: unit 30 x 16 px
  const u = 1.9 * h, j = 2;
  const n = Math.ceil(Wp / (u + j)) + 1;
  let wall = course(-8, foot, n, h, { sky: 6 });
  wall += course(-8, foot + h + j, n + 1, h, { offset: -(u + j) / 2 });
  const crew = block(70, foot, 44, T.closer, { ...STANCE.closer, px: 0.05 });
  const pdfW = 240;
  return `<div class="frame p" style="width:${Wp}px;height:${Hp}px">
   <div class="hdr"><b>Klarable</b><a class="btn sm" style="margin-left:auto">Book a demo</a><span>Menu</span></div>
   <div class="txt" style="left:16px;top:84px;width:358px">
    <h1>Your site engineers send the daily report. You read it by evening.</h1>
    <p class="sub">Klarable Field is a daily site report app for construction and contracting companies. Your site engineers fill it in on their phones: manpower, equipment, work done, delays and photos. You get one PDF per site, with the engineer's name and send time on it.</p>
    <a class="btn wide">Book a 30-minute demo</a><a class="lnk" style="display:block;margin-top:12px">See a sample daily report</a>
   </div>
   <div style="position:absolute;left:${Wp - 16 - pdfW}px;top:${foot - 230}px;width:${pdfW}px;height:230px;overflow:hidden;border-bottom:1px solid ${T.line}">${pdfPage(pdfW)}</div>
   <svg style="position:absolute;left:0;top:0" width="${Wp}" height="${Hp}">${wall}${crew}</svg>
  </div>`;
}
{
  const css = `${FONT}${PDFCSS}
  .frame{position:relative;overflow:hidden;background:#fff;border:1px solid ${T.line};margin:24px}
  .hdr{position:absolute;left:0;right:0;top:0;height:64px;border-bottom:1px solid ${T.line};display:flex;align-items:center;gap:28px;padding:0 120px;box-sizing:border-box;font-size:15px}
  .p .hdr{height:56px;padding:0 16px;gap:12px}
  .hdr b{font-weight:600;font-size:19px;margin-right:auto}.p .hdr b{margin-right:0}
  .txt{position:absolute} h1{font-weight:600;font-size:54px;line-height:1.06;letter-spacing:-.02em;margin:0}
  .p h1{font-size:36px} .sub{font-size:19px;line-height:1.5;color:${T.text2};margin:22px 0 28px}.p .sub{font-size:16px;margin:14px 0 18px}
  .acts{display:flex;gap:22px;align-items:center}
  .btn{display:inline-block;background:${T.ink};color:#fff;border-radius:999px;padding:15px 26px;font-weight:500;font-size:17px}
  .btn.sm{padding:9px 16px;font-size:14px}.btn.wide{display:block;text-align:center}
  .lnk{color:${T.link};text-decoration:underline;text-underline-offset:3px;font-size:17px}
  .status{margin-top:22px;font-size:14px;color:${T.text3}} .note{font-size:12px;color:${T.text2}}`;
  const html = `<!doctype html><meta charset="utf-8"><title>Hero frame</title><style>${css}</style>
  <div style="display:flex;align-items:flex-start">${heroDesktop()}${heroPhone()}</div>`;
  writeFileSync(join(here, "hero.html"), html);
}
console.log("wrote crew-body.html, hero.html");
