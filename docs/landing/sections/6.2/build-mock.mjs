// Grey-box mocks of section 2 "Who it's for" with real Plex fonts. Drawings are placeholders, not art.
// Usage: node build-mock.mjs  (writes who-S.html, who-A.html, who-B.html)
import fs from 'node:fs';
const F = '../../../../brand/handoff/type/fonts/';
const ink = '#1D2B45';
// Placeholder line drawings, 64 x 48 viewBox. Final art is the T8 handmade layer.
const D = {
  gc: `<path d="M4 44h56M8 44V20h48v24M8 32h48M8 26h48M8 38h48M20 20v6M36 20v6M52 20v6M14 26v6M30 26v6M46 26v6M20 32v6M36 32v6M52 32v6M14 38v6M30 38v6M46 38v6M4 20h56"/>`,
  mep: `<path d="M4 10h56M14 10v10M50 10v10M6 20h52v6H6zM4 34h56M4 40h56M22 10v24M42 10v24"/><circle cx="32" cy="37" r="3"/>`,
  fac: `<path d="M8 4v40M24 4v40M40 4v40M56 4v40M8 18h48M8 32h48M4 44h56"/><path d="M24 18l-6 4M40 18l6 4"/>`,
  fin: `<path d="M4 44l12-16h32l12 16zM10 36h44M22 28l-4 16M32 28v16M42 28l4 16"/><path d="M40 8l12 12-4 4-12-12zM36 12l-10 10"/>`,
  stl: `<path d="M26 4v40M38 4v40M24 4h16M24 44h16M38 18h22M38 30h22M38 18v12M60 18v12"/><circle cx="44" cy="22" r="1.5"/><circle cx="44" cy="26" r="1.5"/><circle cx="50" cy="22" r="1.5"/><circle cx="50" cy="26" r="1.5"/>`,
  rnt: `<path d="M10 34h28v-12h10l4 12h4v4H10zM16 22h14v12M38 22l-4-10M34 12l12-6 8 14"/><circle cx="18" cy="40" r="5"/><circle cx="46" cy="40" r="5"/>`,
};
const svg = (k, w=64) => `<svg viewBox="0 0 64 48" width="${w}" height="${w*0.75}" aria-hidden="true" focusable="false" fill="none" stroke="${ink}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${D[k]}</svg>`;
const tradesS = [['gc','General contracting'],['mep','MEP'],['fac','Aluminium and facades'],['fin','Finishing'],['stl','Steel'],['rnt','Equipment rental']];
const tradesA = [
  ['gc','General contracting','Blockwork, formwork, pours'],
  ['mep','MEP','Cable trays, pipework, tests'],
  ['fac','Aluminium and facades','Brackets, units hung, sealing'],
  ['fin','Finishing','Plaster, tiles, paint, by floor'],
  ['stl','Steel structures','Erection, bolting, welding'],
  ['rnt','Equipment rental','Machine hours, idle, fuel'],
];
const css = `
@font-face{font-family:Plex;src:url(${F}ibm-plex-sans-var-latin.woff2) format('woff2');font-weight:100 700}
@font-face{font-family:PlexMono;src:url(${F}ibm-plex-mono-400.woff2) format('woff2')}
*{box-sizing:border-box;margin:0;padding:0}
body{font:400 16px/1.55 Plex,sans-serif;color:${ink};background:#fff}
.prev,.next{padding:24px 16px;background:#F3F3F1;font:13px PlexMono,monospace;color:#6b6b66}
.next h2{font:600 28px/1.15 Plex,sans-serif;color:${ink}}
section.who{padding:64px 16px;max-width:1200px;margin:0 auto}
h2{font-weight:600;font-size:28px;line-height:1.15;letter-spacing:-.015em;text-wrap:balance;max-width:20ch}
.lead{font-size:17px;line-height:1.5;margin-top:12px;max-width:62ch}
ul.trades{list-style:none;display:grid;gap:20px 12px;margin-top:28px}
.S ul.trades{grid-template-columns:repeat(3,1fr)}
.A ul.trades{grid-template-columns:repeat(2,1fr)}
.trades li{display:grid;gap:6px;align-content:start}
.trades .t{font-weight:600;font-size:16px;line-height:1.3}
.trades .r{font:13px/1.4 PlexMono,monospace;color:#3F4B63}
.fine{margin-top:28px;display:grid;gap:10px;font-size:16px;max-width:62ch}
.fine a{color:#2D6AA3;text-underline-offset:3px}
/* B */
.stage{margin-top:24px;position:relative}
.bld{width:100%;height:auto;display:block}
.bld .p{stroke:#B9BDC6;transition:stroke .2s}
.bld .on{stroke:${ink};stroke-width:2}
.chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:16px;list-style:none}
.chips button{font:500 15px Plex,sans-serif;color:${ink};background:#fff;border:1px solid #C9CCD3;border-radius:12px;min-height:44px;padding:0 14px}
.chips button[aria-pressed=true]{background:${ink};color:#fff;border-color:${ink}}
.cap{margin-top:12px;min-height:3em;font-size:16px}
.cap b{font-weight:600}
.cap .r{display:block;font:13px/1.4 PlexMono,monospace;color:#3F4B63}
@media (min-width:1024px){
 section.who{padding:128px 40px}
 h2{font-size:40px}.lead{font-size:19px}
 .S ul.trades,.A ul.trades{grid-template-columns:repeat(6,1fr);gap:24px}
 .B .grid{display:grid;grid-template-columns:5fr 7fr;gap:56px;align-items:center}
 .B .stage{margin-top:0}
}`;
const page = (cls, title, body) => `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title><style>${css}</style></head><body>
<div class="prev">end of hero (PDF on wall strip)</div>
<section id="who-its-for" class="who ${cls}" aria-labelledby="who-h">${body}</section>
<div class="next"><h2>What goes into a daily site report</h2></div></body></html>`;

// S: STRATEGY 6.2 as written
const S = page('S','Who S', `
<h2 id="who-h">Made for contractors who run more than one site.</h2>
<p class="lead">Klarable Field is made for contractors, subcontractors and equipment rental firms in Egypt with more than one active site.</p>
<ul class="trades">${tradesS.map(([k,t])=>`<li>${svg(k,56)}<span class="t">${t}</span></li>`).join('')}</ul>
<div class="fine"><p>One site that you visit every day? You may not need it yet, but we're happy to talk.</p>
<p>Working in Saudi Arabia or the UAE? Message us and we'll tell you when we're there.</p></div>`);

// A: recommended static line-up
const A = page('A','Who A', `
<h2 id="who-h">Made for contractors with work on more than one site.</h2>
<p class="lead">Klarable Field is for contractors, subcontractors and equipment rental firms in Egypt with work on two or more sites at once.</p>
<ul class="trades" aria-label="Trades">${tradesA.map(([k,t,r])=>`<li>${svg(k,64)}<span class="t">${t}</span><span class="r">${r}</span></li>`).join('')}</ul>
<div class="fine"><p>Only one site, and you're on it every day? You may not need Klarable yet. We're still happy to talk.</p>
<p>Working in the Gulf? We're in Egypt today. <a href="mailto:contact@klarable.com?subject=Tell%20me%20when%20you%20open%20in%20the%20Gulf">Email us</a> and we'll write when we open there.</p></div>`);

// B: one building, six trades (still shown with Facades selected)
const parts = {
  gc:  `<path class="p" d="M40 250V70M140 250V70M240 250V70M340 250V70M30 250h330M30 190h330M30 130h330M30 70h330"/>`,
  stl: `<path class="p" d="M30 70l90-34h150l90 34M120 36v34M270 36v34M195 36v34"/>`,
  fac: `<path class="p" d="M360 70v180M372 70v180M360 100h12M360 130h12M360 160h12M360 190h12M360 220h12"/>`,
  mep: `<path class="p" d="M70 80v170M78 80v170M50 120h80M50 180h80"/>`,
  fin: `<path class="p" d="M160 245h160M160 240l8 5M190 240l8 5M220 240l8 5M250 240l8 5M280 240l8 5M150 200h20M150 210h20"/>`,
  rnt: `<path class="p" d="M392 250h-6v-14h-26v14h-6M362 236l-10-18 20-8 10 14"/><circle class="p" cx="364" cy="254" r="5"/><circle class="p" cx="386" cy="254" r="5"/>`,
};
const bsvg = sel => `<svg class="bld" viewBox="0 0 410 270" role="img" aria-label="Drawing of one building under construction with six trades marked: structure, steel roof, MEP risers, aluminium facade, finishing and a rented loader." data-nosnippet fill="none" stroke-width="1.5" stroke-linecap="round">
${Object.entries(parts).map(([k,p])=>`<g data-t="${k}">${k===sel?p.replaceAll('class="p"','class="p on"'):p}</g>`).join('')}
<path d="M10 260h395" stroke="#1D2B45"/></svg>`;
const B = page('B','Who B', `<div class="grid"><div>
<h2 id="who-h">Made for contractors with work on more than one site.</h2>
<p class="lead">Klarable Field is for contractors, subcontractors and equipment rental firms in Egypt with work on two or more sites at once.</p></div>
<div class="stage">${bsvg('fac')}
<ul class="chips" aria-label="Trades">${tradesA.map(([k,t])=>`<li><button type="button" aria-pressed="${k==='fac'}">${t}</button></li>`).join('')}</ul>
<p class="cap" aria-live="polite"><b>Aluminium and facades.</b> Brackets fixed, units hung and joints sealed, floor by floor.<span class="r">One report per site, every evening.</span></p></div></div>
<div class="fine"><p>Only one site, and you're on it every day? You may not need Klarable yet. We're still happy to talk.</p>
<p>Working in the Gulf? We're in Egypt today. <a href="mailto:contact@klarable.com">Email us</a> and we'll write when we open there.</p></div>`);
fs.writeFileSync('who-S.html', S); fs.writeFileSync('who-A.html', A); fs.writeFileSync('who-B.html', B);
console.log('ok');

// A2: A tightened to the 1.1-screen budget (shorter H2 and lead, one-line record words, 48 px drawings, 48 px padding)
const tradesA2 = [['gc','General contracting','Blockwork, pours'],['mep','MEP','Trays, pipework'],['fac','Aluminium and facades','Brackets, units'],['fin','Finishing','Plaster, tiles'],['stl','Steel structures','Erection, bolts'],['rnt','Equipment rental','Machine hours']];
const A2 = page('A A2','Who A2', `<style>.A2{padding-top:48px;padding-bottom:48px}.A2 ul.trades{gap:16px 12px;margin-top:20px}.A2 .fine{margin-top:20px;gap:8px}@media(min-width:1024px){.A2{padding:96px 40px}}</style>
<h2 id="who-h">Made for contractors with more than one site.</h2>
<p class="lead">For contractors, subcontractors and equipment rental firms in Egypt with work on two or more sites.</p>
<ul class="trades" aria-label="Trades">${tradesA2.map(([k,t,r])=>`<li>${svg(k,48)}<span class="t">${t}</span><span class="r">${r}</span></li>`).join('')}</ul>
<div class="fine"><p>Only one site, and you're on it every day? You may not need Klarable yet. We're still happy to talk.</p>
<p>Working in the Gulf? We're in Egypt today. <a href="mailto:contact@klarable.com?subject=Tell%20me%20when%20you%20open%20in%20the%20Gulf">Email us</a> and we'll write when we open there.</p></div>`);
fs.writeFileSync('who-A2.html', A2);
