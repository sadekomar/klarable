// The icon sheet (icons/icons.png), drawn from the shipped SVGs in icons/svg with the handoff kit
// (IBM Plex Sans + Mono, checked per render). The 48 cuts themselves are unchanged (source: concepts/R14-world).
//   node brand/handoff/build/icons-sheet.mjs
import fs from 'node:fs';
import { C, P, shot, done } from './kit.mjs';
const SIZES = [24, 20, 16];
const PAD = { 24: 2, 20: 1, 16: 1 };
const NAMES = [...new Set(fs.readdirSync(P('icons/svg')).filter((f) => /-(16|20|24)\.svg$/.test(f) && !f.includes('marketing')).map((f) => f.replace(/-(16|20|24)\.svg$/, '')))];
const ORDER = ['site', 'works', 'daily-report', 'checklist', 'photo', 'sign-off', 'day', 'issue', 'weather', 'time', 'crew', 'location', 'materials', 'send', 'delivery', 'offline'];
NAMES.sort((x, y) => ORDER.indexOf(x) - ORDER.indexOf(y));
const iconSvg = (n, S) => fs.readFileSync(P(`icons/svg/${n}-${S}.svg`), 'utf8').replace(/currentColor/g, C.ink);
const data = {}; for (const n of NAMES) for (const S of SIZES) data[`${n}-${S}`] = iconSvg(n, S);
const Z = 8;
  const cell = (n, S) => `<div style="display:flex;flex-direction:column;gap:8px"><div style="position:relative;width:${S * Z}px;height:${S * Z}px;background:${C.surface}">
     <canvas data-k="${n}-${S}" width="${S}" height="${S}" style="width:${S * Z}px;height:${S * Z}px;image-rendering:pixelated;position:absolute;inset:0"></canvas>
     <svg width="${S * Z}" height="${S * Z}" style="position:absolute;inset:0">${Array.from({ length: S + 1 }, (_, i) => `<path d="M${i * Z} 0V${S * Z}M0 ${i * Z}H${S * Z}" stroke="${C.stone3}" stroke-width="1" opacity=".7"/>`).join('')}
     <rect x="${PAD[S] * Z}" y="${PAD[S] * Z}" width="${(S - 2 * PAD[S]) * Z}" height="${(S - 2 * PAD[S]) * Z}" fill="none" stroke="${C.coral}" stroke-width="1" stroke-dasharray="3 3"/></svg></div></div>`;
  const rows = NAMES.map(n => `<div style="display:flex;gap:28px;align-items:flex-end"><div class=mono style="width:130px;font-size:14px;color:${C.ink2};padding-bottom:4px">${n}</div>${SIZES.map(S => cell(n, S)).join('')}
     <div style="display:flex;gap:18px;align-items:flex-end;margin-left:24px">${SIZES.slice().reverse().map(S => `<canvas data-k="${n}-${S}" width="${S}" height="${S}" style="width:${S}px;height:${S}px"></canvas>`).join('')}</div></div>`);
  const half = Math.ceil(rows.length / 2);
  const html = `<div style="padding:88px 96px">
   <div class=lbl style="color:${C.ink2}">Icons · brand kit v1.3</div>
   <div class=d style="font-size:88px;margin-top:20px">Sixteen icons, one weight.</div>
   <div style="font-size:21px;line-height:1.5;color:${C.ink2};margin-top:22px;max-width:1300px">One 2 px stroke in every cut, centred on whole pixels, so straight edges land on the pixel grid at 16, 20 and 24. Each size is drawn for itself, not scaled. Boxes carry the course corners: 2 px on top, 1 px at the bottom. Nothing crosses the dashed live area. R14 redrew works as a one-wheel barrow and send at 16 px in whole pixels; R13 re-balanced the set: every icon's ink coverage is within ±15% of the mean at 16 and 24 px (PIL table: icons/weights.md). Crew-16 has solid heads so the figures never fuse; offline is a no-signal glyph, not a slashed cloud. Real 1x rasters, enlarged 8x.</div>
   <div style="display:flex;gap:96px;margin-top:64px">
    <div style="display:flex;flex-direction:column;gap:26px">${rows.slice(0, half).join('')}</div>
    <div style="display:flex;flex-direction:column;gap:26px">${rows.slice(half).join('')}</div></div>
   <div id=stats class=mono style="margin-top:56px;font-size:14px;color:${C.ink2};line-height:1.6;max-width:1700px"></div>
  </div>
  <script>
   const D = ${JSON.stringify(data)};
   window.__done = Promise.all(Object.entries(D).map(([k, svg]) => new Promise(res => { const im = new Image(); im.onload = () => { document.querySelectorAll('canvas[data-k="' + k + '"]').forEach(cv => cv.getContext('2d').drawImage(im, 0, 0)); res(); }; im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); })))
   .then(() => { const pad = ${JSON.stringify(PAD)}; let spill = [], cov = {};
     for (const [k] of Object.entries(D)) { const S = +k.split('-').pop(); const cv = document.querySelector('canvas[data-k="' + k + '"]'); const a = cv.getContext('2d').getImageData(0, 0, S, S).data; let ink = 0;
       for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const v = a[(y * S + x) * 4 + 3]; ink += v / 255; if (v > 8 && (x < pad[S] || y < pad[S] || x >= S - pad[S] || y >= S - pad[S])) spill.push(k + '@' + x + ',' + y); }
       if (S === 24) cov[k.replace('-24', '')] = ink / (S * S); }
     const vals = Object.values(cov), mean = vals.reduce((a, b) => a + b) / vals.length;
     document.getElementById('stats').textContent = 'Checked on the 1x rasters: ' + (spill.length ? 'SPILL ' + spill.join(' ') : 'no pixel outside the live area in any of the 48 cuts') + '. Ink coverage at 24: ' + (Math.min(...vals) * 100).toFixed(1) + '% to ' + (Math.max(...vals) * 100).toFixed(1) + '% (mean ' + (mean * 100).toFixed(1) + '%). ' + Object.entries(cov).map(([n, v]) => n + ' ' + (v * 100).toFixed(0)).join(' · ');
     window.__stats = { spill, cov }; });
  </script>`;
  await shot(html, 2000, 2280, P('icons/icons.png'));
  await done();
