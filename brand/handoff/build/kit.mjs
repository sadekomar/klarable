// Shared drawing kit for the handoff's reference images (crew/examples, system/mascot-role, crew moments).
// Everything here comes from the shipped package, nothing from concepts/ or reviews/:
//   type      stock IBM Plex Sans + Plex Mono (type/fonts), checked per render: any other font fails
//   colour    token hex only (tokens/tokens.css), checked at load
//   wordmark  logo/klarable-wordmark{,-small}.svg (R15 Section), lockups logo/product/*.svg
//   symbol    logo/klarable-symbol*.svg (Coursed K): only as favicon, app icon, avatar
//   crew      crew/svg/*.svg (see-through eyes), untouched
//   wall      device/wall.js (R14: running bond, mortar beds, one Sky unit = today)
//   icons     icons/svg, photos photography/interim with credits.csv
// Used by: node crew/moments.mjs, node ../system/mascot-role/build.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import * as W from '../device/wall.js';

const require = createRequire(import.meta.url);
let pw; try { pw = require('playwright'); } catch { pw = require('/opt/node-tools/node_modules/playwright'); }

export const HO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const P = (...a) => path.resolve(HO, ...a);
const read = (f) => fs.readFileSync(P(f), 'utf8');

// ---------- type: stock IBM Plex ----------
const FD = P('type/fonts');
export const fontsCss = `@font-face{font-family:'IBM Plex Sans';font-weight:100 700;src:url(file://${FD}/ibm-plex-sans-var-latin.woff2) format('woff2')}
@font-face{font-family:'IBM Plex Mono';font-weight:400;src:url(file://${FD}/ibm-plex-mono-400.woff2) format('woff2')}
@font-face{font-family:'IBM Plex Mono';font-weight:500;src:url(file://${FD}/ibm-plex-mono-500.woff2) format('woff2')}`;
export const FONTS_ALLOWED = ['IBM Plex Sans', 'IBM Plex Mono'];

// ---------- colour: every value must be in tokens.css ----------
export const C = {
  ground: '#F8F2E8', ground2: '#F1E8DA', stone50: '#FCF9F3', surface: '#FFFDF9',
  stone3: '#E4DACB', stone4: '#CDC2B3', stone5: '#AEA394', stone6: '#8E8478',
  ink: '#1D2B45', ink8: '#2F3D57', ink2: '#556176', ink5: '#7C8799', ink4: '#A0A8B7', ink3: '#C1C8D3',
  sky: '#7AB3E0', sky2: '#C4E3FA', sky1: '#E0F0FD', deep: '#2D6AA3',
  sun: '#F3B23E', sun1: '#F8EDD5', sun8: '#724100', coral: '#E6775A', coral6: '#C45439',
};
export const TOKENS = [...new Set(read('tokens/tokens.css').match(/#[0-9A-Fa-f]{6}/g).map((s) => s.toUpperCase()))];
for (const [k, v] of Object.entries(C)) if (!TOKENS.includes(v.toUpperCase())) throw new Error(`off-token colour ${k} ${v}`);
const HEX = { 'stone-300': C.stone3, 'stone-400': C.stone4, 'stone-500': C.stone5, 'stone-600': C.stone6, 'sky-400': C.sky, 'coral-500': C.coral };

// ---------- logo: the shipped files ----------
const inner = (s) => s.slice(s.indexOf('>', s.indexOf('<svg')) + 1, s.lastIndexOf('</svg>')).replace(/<title>.*?<\/title>/s, '').replace(/<!--.*?-->/gs, '');
const vbOf = (s) => s.match(/viewBox="([^"]+)"/)[1].split(/[\s,]+/).map(Number);
const art = (f) => { const s = read(f); return { vb: vbOf(s), inner: inner(s) }; };
const WM = { big: art('logo/klarable-wordmark.svg'), small: art('logo/klarable-wordmark-small.svg') };
const LK = Object.fromEntries(['field', 'crm', 'office'].map((n) => [n, art(`logo/product/klarable-${n}.svg`)]));
const SYM = { master: art('logo/klarable-symbol.svg'), small: art('logo/klarable-symbol-small.svg'), p16: art('logo/klarable-symbol-16.svg'), p24: art('logo/klarable-symbol-24.svg'), p32: art('logo/klarable-symbol-32.svg') };
const svgArt = (a, w, h, color, style, label) => `<svg style="display:block;flex:none;width:${w.toFixed(2)}px;height:${h.toFixed(2)}px;overflow:visible;color:${color};${style}" viewBox="${a.vb.join(' ')}" fill="currentColor" role="img" aria-label="${label}">${a.inner}</svg>`;
/** The wordmark, cap = ascender (the l) in px. Master from 25 px, small cut below. Ink or cream only. */
export function wm(cap, color = C.ink, style = '') {
  if (![C.ink, C.ground].includes(color)) throw new Error('wordmark colour must be ink or cream');
  const m = cap >= 25 ? WM.big : WM.small, s = cap / (cap >= 25 ? 730 : m.vb[3]);
  return svgArt(m, m.vb[2] * s, m.vb[3] * s, color, style, 'Klarable');
}
/** A pre-made product lockup ("Klarable Field"), cap = ascender in px. */
export function lockup(name, cap, color = C.ink, style = '') {
  const m = LK[name], s = cap / 730;
  return svgArt(m, m.vb[2] * s, m.vb[3] * s, color, style, `Klarable ${name[0].toUpperCase()}${name.slice(1)}`);
}
/** The Coursed K alone, in a box of `box` px (cut picked for the size). Never beside the wordmark. */
export function sym(box, color = C.ink, style = '') {
  const c = SYM[box <= 16 ? 'p16' : box <= 24 ? 'p24' : box <= 32 ? 'p32' : box < 64 ? 'small' : 'master'];
  return svgArt(c, box, box, color, style, 'Klarable');
}
/** The shipped favicon (ICO source PNG, cream K on an ink tile). */
export const favicon = () => `<img src="file://${P('app-icons/source/favicon-32.png')}" width=16 height=16 style="display:block;width:16px;height:16px;flex:none" alt="">`;
/** The social avatar / app icon: cream tile, ink K at cap 0.62. */
export const avatar = (s, r = 4) => `<div style="position:relative;width:${s}px;height:${s}px;border-radius:${r}px;background:${C.ground};box-shadow:inset 0 0 0 1px ${C.stone3};flex:none;display:flex;align-items:center;justify-content:center">${sym(Math.round(s * 0.86))}</div>`;

// ---------- crew (shipped svg) and icons ----------
export const crew = (name, blockH, style = '') => {
  const s = read(`crew/svg/crew-${name}.svg`);
  const fh = name.startsWith('member') ? blockH * 1.3 : blockH * 2.75;
  return s.replace(/<\?xml.*?\?>/, '').replace('<svg', `<svg style="display:block;height:${fh.toFixed(1)}px;width:auto;flex:none;${style}"`);
};
/** A crew file cropped to the block and its bed (no empty stage around it), blockH px tall. */
export const crewTight = (name, blockH, style = '') => {
  const s = read(`crew/svg/crew-${name}.svg`).replace(/<\?xml.*?\?>/, '');
  const vb = name === 'sent' ? '-175 -250 350 275' : '-100 -104 200 116';
  const [, , w, h] = vb.split(' ').map(Number);
  return s.replace(/viewBox="[^"]+"/, `viewBox="${vb}"`).replace('<svg', `<svg style="display:block;height:${(blockH * h / 100).toFixed(1)}px;width:${(blockH * w / 100).toFixed(1)}px;flex:none;overflow:visible;${style}"`);
};
export const stickerImg = (file, size, style = '') => `<img src="file://${P('crew/stickers/' + file + '.png')}" width=${size} height=${size} style="display:block;flex:none;${style}" alt="">`;
export const icon = (name, size = 24, color = C.ink) => {
  const s = read(`icons/svg/${name}-${size <= 16 ? 16 : size <= 20 ? 20 : 24}.svg`);
  return s.replace(/<title>.*?<\/title>/, '').replace(/(<svg\b[^>]*?)\s+width="\d+"\s+height="\d+"/, '$1')
    .replace(/<svg\b/, `<svg width="${size}" height="${size}" style="display:block;flex:none;color:${color}"`);
};

// ---------- photos: the licensed interim set ----------
const parseCsv = (t) => { const rows = []; let row = [], f = '', q = false;
  for (let i = 0; i < t.length; i++) { const ch = t[i];
    if (q) { if (ch === '"') { if (t[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += ch; }
    else if (ch === '"') q = true; else if (ch === ',') { row.push(f); f = ''; } else if (ch === '\n') { row.push(f); rows.push(row); row = []; f = ''; } else if (ch !== '\r') f += ch; }
  if (f || row.length) { row.push(f); rows.push(row); } return rows; };
const csv = parseCsv(read('photography/credits.csv')); const hd = csv[0];
export const CREDITS = Object.fromEntries(csv.slice(1).filter((r) => r.length > 3).map((r) => { const o = Object.fromEntries(hd.map((k, i) => [k, r[i]])); return [o.file.slice(0, 6), o]; }));
const GR = P('photography/interim');
export const photoUrl = (id, crop = '') => { const f = fs.readdirSync(GR).find((n) => n.startsWith(id + '-') && (crop ? n.endsWith(`-${crop}.jpg`) : !/-\dx\d\.jpg$/.test(n))); if (!f) throw new Error('no photo ' + id + ' ' + crop); return 'file://' + path.join(GR, f); };
export const creditText = (id) => { const c = CREDITS[id]; return `${c.author.replace(/ from .*$/, '').replace(/ @ Flickr$/, '')}, ${c.licence}`; };
export const photo = (id, w, h, { crop = '', pos = '50% 50%', r = '0', st = '' } = {}) =>
  `<div data-photo style="width:${w}px;height:${h}px;border-radius:${r};background:url(${photoUrl(id, crop)}) ${pos} / cover no-repeat;flex:none;${st}"></div>`;

// ---------- the course: device/wall.js (R14) ----------
export const { cornersFor, jointFor, unitPath } = W;
export const courseR = (h) => { const [t, b] = W.cornersFor(h); return `${(t * h).toFixed(1)}px ${(t * h).toFixed(1)}px ${(b * h).toFixed(1)}px ${(b * h).toFixed(1)}px`; };
export const uPath = (x, y, w, h) => { const [t, b] = W.cornersFor(h); return W.unitPath(x, y, w, h, t, b); };
export const unit = (x, y, w, h, face = C.stone3) => `<path d="${uPath(x, y, w, h)}" fill="${face}"/>`;
/** A wall from device/wall.js with token hex: { html, W, H, ... }. Exactly one Sky unit when today is set. */
export const wallSvg = (o, style = '') => { const w = W.wall(o); const s = W.toSvg(w, { colour: (t) => HEX[t] }).replace('<svg ', `<svg style="display:block;overflow:visible;${style}" `); return { ...w, html: s }; };
export const countWallSvg = (o, style = '') => { const w = W.countWall(o); return { ...w, html: W.toSvg(w, { colour: (t) => HEX[t] }).replace('<svg ', `<svg style="display:block;overflow:visible;${style}" `) }; };
export const tick = (s = 12, c = C.ink) => `<svg width="${s}" height="${s}" viewBox="0 0 12 12" style="display:block;flex:none"><path d="M2 6.5L5 9.2L10.2 3" fill="none" stroke="${c}" stroke-width="1.8"/></svg>`;


// ---------- neutral browser chrome (light), the shipped favicon on Klarable tabs ----------
const gFav = (kind, c = C.ink5) => {
  const g = { doc: `<path d="M4 1.5h5.5L12.5 4.5V14.5H4Z" fill="none" stroke="${c}" stroke-width="1.3"/><path d="M9.5 1.5V4.5H12.5" fill="none" stroke="${c}" stroke-width="1.3"/>`,
    mail: `<rect x="1.5" y="3.5" width="13" height="9" rx="1.5" fill="none" stroke="${c}" stroke-width="1.3"/><path d="M2 4.5l6 4.5 6-4.5" fill="none" stroke="${c}" stroke-width="1.3"/>` }[kind];
  return `<svg width=16 height=16 viewBox="0 0 16 16" style="display:block;flex:none">${g}</svg>`;
};
export function tabBar(tabs, w) {
  const xm = `<svg width=10 height=10 viewBox="0 0 10 10" style="margin-left:auto;flex:none"><path d="M2 2L8 8M8 2L2 8" stroke="${C.ink2}" stroke-width="1.3"/></svg>`;
  let x = 10, o = '';
  tabs.forEach((t, i) => {
    const tw = t.w ?? 220;
    o += `<div class="abs row" style="left:${x}px;top:8px;width:${tw}px;height:34px;border-radius:9px 9px 0 0;${t.active ? `background:${C.surface}` : ''};padding:0 12px;gap:8px;font-size:12.5px;color:${t.active ? C.ink : C.ink2};white-space:nowrap;overflow:hidden">
      <div style="width:16px;height:16px;flex:none">${t.k ? favicon() : gFav(t.fav, C.ink2)}</div><span style="overflow:hidden;text-overflow:ellipsis">${t.title}</span>${xm}</div>`;
    if (!t.active && !tabs[i + 1]?.active) o += `<div class=abs style="left:${x + tw}px;top:17px;width:1px;height:16px;background:${C.stone5}"></div>`;
    x += tw + 2;
  });
  o += `<svg class=abs style="left:${x + 10}px;top:19px" width=12 height=12 viewBox="0 0 12 12"><path d="M6 1V11M1 6H11" stroke="${C.ink2}" stroke-width="1.4"/></svg>`;
  return `<div style="position:relative;width:${w}px;height:42px;background:${C.stone3};flex:none">${o}</div>`;
}
const navIcons = `<svg width=74 height=16 viewBox="0 0 74 16" style="flex:none"><path d="M9 3L4 8L9 13" fill="none" stroke="${C.ink2}" stroke-width="1.5"/><path d="M29 3L34 8L29 13" fill="none" stroke="${C.ink2}" stroke-width="1.5"/><path d="M68 5A5.2 5.2 0 1 0 69 9.5" fill="none" stroke="${C.ink2}" stroke-width="1.5"/><path d="M65.5 4.2L68.6 4.8L68.2 1.6" fill="none" stroke="${C.ink2}" stroke-width="1.5"/></svg>`;
export function browser({ x, y, w, h, tabs, url, content }) {
  return `<div class=abs style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;border-radius:12px;overflow:hidden;box-shadow:0 0 0 1px ${C.stone5};background:${C.surface}">
   <div class=abs style="left:0;top:0">${tabBar(tabs, w)}</div>
   <div class="abs row" style="left:0;top:42px;width:${w}px;height:44px;background:${C.surface};border-bottom:1px solid ${C.stone3};padding:0 14px;gap:14px">${navIcons}
     <div class=row style="flex:1;height:30px;border-radius:15px;background:${C.ground2};padding:0 14px;font-size:13.5px;color:${C.ink};gap:8px"><svg width=11 height=13 viewBox="0 0 11 13"><rect x="1" y="5.5" width="9" height="7" rx="1.5" fill="${C.ink5}"/><path d="M3 5.5V4a2.5 2.5 0 015 0v1.5" fill="none" stroke="${C.ink5}" stroke-width="1.4"/></svg>${url}</div></div>
   <div class=abs style="left:0;top:86px;width:${w}px;height:${h - 86}px;overflow:hidden;background:${C.ground}">${content}</div></div>`;
}
/** A phone (light), 390 x 844 screen at `s`, status bar 9:41; content fills the screen under the status bar. */
export function phone({ x, y, s = 1, content }) {
  const w = 390, h = 844;
  return `<div class=abs style="left:${x}px;top:${y}px;width:${w + 24}px;height:${h + 24}px;transform:scale(${s});transform-origin:0 0;border-radius:62px;background:${C.stone3};box-shadow:inset 0 0 0 1px ${C.stone5}">
   <div class=abs style="left:12px;top:12px;width:${w}px;height:${h}px;border-radius:50px;overflow:hidden;background:${C.ground}">
    <div class="abs row" style="left:0;top:0;width:${w}px;height:54px;padding:0 34px;justify-content:space-between;font-size:16px;font-weight:600">
      <span>9:41</span><div style="position:absolute;left:${w / 2 - 62}px;top:12px;width:124px;height:34px;border-radius:17px;background:${C.ink}"></div>
      <svg width=62 height=14 viewBox="0 0 62 14"><rect x="0" y="9" width="3" height="5" rx="1" fill="${C.ink}"/><rect x="5" y="6" width="3" height="8" rx="1" fill="${C.ink}"/><rect x="10" y="3" width="3" height="11" rx="1" fill="${C.ink}"/><rect x="15" y="0" width="3" height="14" rx="1" fill="${C.ink}"/><rect x="34" y="1" width="24" height="12" rx="3.5" fill="none" stroke="${C.ink}" stroke-width="1.2"/><rect x="36" y="3" width="17" height="8" rx="2" fill="${C.ink}"/></svg></div>
    <div class=abs style="left:0;top:54px;width:${w}px;height:${h - 54}px">${content}</div>
    <div class=abs style="left:${w / 2 - 67}px;bottom:8px;width:134px;height:5px;border-radius:3px;background:${C.ink}"></div></div></div>`;
}

// ---------- page ----------
export const base = `
${fontsCss}
*{box-sizing:border-box;margin:0;padding:0}
html{font-family:'IBM Plex Sans';font-variant-numeric:lining-nums tabular-nums;-webkit-font-smoothing:antialiased;color:${C.ink}}
body{background:${C.ground}}
.mono{font-family:'IBM Plex Mono'}
.d{font-weight:600;letter-spacing:-0.025em;line-height:1.02;font-variant-numeric:proportional-nums}
.h{font-weight:600;letter-spacing:-0.015em;line-height:1.1;text-wrap:balance}
.lbl{font-size:11px;font-weight:600;letter-spacing:.07em;text-transform:uppercase}
p,.p{text-wrap:pretty}
.btn{display:inline-flex;align-items:center;justify-content:center;height:48px;padding:0 22px;border-radius:${courseR(48)};font-weight:500;font-size:16px;flex:none;white-space:nowrap}
.btn.p{background:${C.ink};color:${C.ground}}.btn.s{background:${C.surface};color:${C.ink};box-shadow:inset 0 0 0 1px ${C.ink5}}
.link{color:${C.deep};font-weight:500;text-decoration:underline;text-underline-offset:5px;text-decoration-thickness:1px}
.card{background:${C.surface};border-radius:${courseR(40)};box-shadow:inset 0 0 0 1px ${C.stone3}}
.tag{display:inline-flex;align-items:center;gap:5px;font-size:12px;font-weight:500;height:22px;padding:0 8px;border-radius:3px 3px 1.5px 1.5px}
.abs{position:absolute}
.row{display:flex;align-items:center}
`;

/** The band under each reference image: level, what the image shows, the crew rule. */
export const band = (lvl, title, note, w, h) => `<div class="abs row" style="left:0;width:${w}px;top:${h - 64}px;height:64px;padding:0 40px;gap:18px;background:${C.ground2};border-top:1px solid ${C.stone3}">
  <span class=lbl style="background:${C.ink};color:${C.ground};height:28px;display:inline-flex;align-items:center;padding:0 12px;border-radius:${courseR(28)}">${lvl}</span>
  <span class=h style="font-size:19px">${title}</span><span style="margin-left:auto;font-size:14px;color:${C.ink2}">${note}</span></div>`;

let chrome;
/** Render html at w x h to out (PNG). Fails if any glyph is set in a font other than IBM Plex, or an image is broken. */
export async function shot(html, w, h, out, { scale = 1 } = {}) {
  chrome ??= await pw.chromium.launch();
  const p = await chrome.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: scale });
  const tmp = path.join(path.dirname(out), '.tmp-' + path.basename(out) + '.html');
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(tmp, `<!doctype html><html><head><meta charset=utf-8><style>${base}</style></head><body style="width:${w}px;height:${h}px;overflow:hidden;position:relative">${html}</body></html>`);
  try {
    await p.goto('file://' + tmp, { waitUntil: 'load' });
    await p.evaluate(async () => { await document.fonts.ready; await Promise.all([...document.images].map((i) => i.decode().catch(() => {}))); if (window.__done) await window.__done; });
    await p.waitForTimeout(200);
    const broken = await p.evaluate(() => [...document.images].filter((i) => !i.complete || !i.naturalWidth).map((i) => i.src));
    await p.screenshot({ path: out });
    const cdp = await p.context().newCDPSession(p);
    await cdp.send('DOM.enable'); await cdp.send('CSS.enable');
    const { root } = await cdp.send('DOM.getDocument', { depth: -1 });
    const { nodeIds } = await cdp.send('DOM.querySelectorAll', { nodeId: root.nodeId, selector: 'body, body *' });
    const fonts = {};
    for (const id of nodeIds) { try { for (const f of (await cdp.send('CSS.getPlatformFontsForNode', { nodeId: id })).fonts) fonts[f.familyName] = (fonts[f.familyName] ?? 0) + f.glyphCount; } catch {} }
    const bad = Object.keys(fonts).filter((f) => !FONTS_ALLOWED.includes(f.replace(/ (Regular|Medium|SemiBold|Text|Light)$/, '')));
    console.log(path.basename(out), JSON.stringify(fonts), bad.length || broken.length ? `FAIL off-font ${bad} broken ${broken}` : 'fonts ok');
    if (bad.length || broken.length) process.exitCode = 1;
  } finally { fs.rmSync(tmp, { force: true }); await p.close(); }
}
export const done = async () => { if (chrome) await chrome.close(); };
