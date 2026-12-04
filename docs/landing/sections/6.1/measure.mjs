// Measures the hero: where the button and the PDF's key lines land, per viewport and text scale.
// Usage: node measure.mjs hero-R.html [shot]
import { chromium } from '/opt/node22/lib/node_modules/playwright/index.mjs';
import path from 'node:path';
const f = process.argv[2]; const file = 'file://' + path.resolve(f);
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
const vps = [[320,640,1],[360,667,1],[360,800,1],[375,667,1],[414,896,1],[360,667,1.3],[1366,768,1],[1440,900,1]];
console.log(f);
for (const [w,h,scale] of vps) {
  const ctx = await b.newContext({ viewport:{width:w,height:h}, deviceScaleFactor:2, isMobile:w<1024, hasTouch:w<1024 });
  const p = await ctx.newPage(); await p.goto(file); await p.evaluate(() => document.fonts.ready);
  if (scale!==1) await p.addStyleTag({content:`body{zoom:${scale}}`});
  const r = await p.evaluate(() => {
    const g = s => { const e=document.querySelector(s); if(!e) return null; const r=e.getBoundingClientRect(); return {t:Math.round(r.top+scrollY), b:Math.round(r.bottom+scrollY)}; };
    const lines = el => { const r=document.createRange(); r.selectNodeContents(el); return Math.round(el.getBoundingClientRect().height/parseFloat(getComputedStyle(el).lineHeight)); };
    return { h1L: lines(document.querySelector('h1')), subL: lines(document.querySelector('.sub')),
      btn: g('[data-k=btn]'), pdf: g('.pdf'), site: g('[data-k=site]'), date: g('[data-k=date]'), sent: g('[data-k=sent]'), people: g('[data-k=people]'), issue: g('.iss'), overflowX: document.documentElement.scrollWidth > innerWidth,
      fonts: document.fonts.check('16px Plex') };
  });
  const fit = k => r[k] ? (r[k].b <= h ? `${k} ${r[k].b} in` : `${k} ${r[k].b} OUT`) : '';
  console.log(`${w}x${h}${scale!==1?' text x'+scale:''}: H1 ${r.h1L} lines, sub ${r.subL} lines, button bottom ${r.btn.b}, PDF top ${r.pdf.t}; ${['site','date','sent','people','issue'].map(fit).join('; ')}${r.overflowX?'; SIDEWAYS OVERFLOW':''}${r.fonts?'':'; FALLBACK FONT'}`);
  if (process.argv[3] && scale===1 && (w===360&&h===667 || w===1366)) await p.screenshot({ path: f.replace('.html',`-${w}.png`) });
  await ctx.close();
}
await b.close();
