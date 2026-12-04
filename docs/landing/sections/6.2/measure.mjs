// Measures section 2's height in screens and checks overflow, per viewport and text scale.
// Usage: node measure.mjs who-A.html [shot]
import { chromium } from '/opt/node22/lib/node_modules/playwright/index.mjs';
import path from 'node:path';
const f = process.argv[2]; const file = 'file://' + path.resolve(f);
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
const vps = [[320,640,1],[360,667,1],[375,667,1],[414,896,1],[360,667,1.3],[360,667,2],[1366,768,1],[1440,900,1]];
console.log(f);
for (const [w,h,scale] of vps) {
  const ctx = await b.newContext({ viewport:{width:w,height:h}, deviceScaleFactor:2, isMobile:w<1024, hasTouch:w<1024 });
  const p = await ctx.newPage(); await p.goto(file); await p.evaluate(() => document.fonts.ready);
  if (scale!==1) await p.addStyleTag({content:`html{font-size:${scale*100}%} body{font-size:${16*scale}px} h2{font-size:${(w<1024?28:40)*scale}px} .lead{font-size:${17*scale}px} .trades .t{font-size:${16*scale}px} .r{font-size:${13*scale}px!important} .fine{font-size:${16*scale}px}`});
  const r = await p.evaluate(() => {
    const s = document.querySelector('section.who').getBoundingClientRect();
    const lines = el => el ? Math.round(el.getBoundingClientRect().height/parseFloat(getComputedStyle(el).lineHeight)) : 0;
    const labels = [...document.querySelectorAll('.trades .t, .chips button')].map(e=>e.getBoundingClientRect().height);
    const ul = document.querySelector('ul.trades, .stage'); const u = ul.getBoundingClientRect();
    return { h: Math.round(s.height), h2L: lines(document.querySelector('#who-h')), leadL: lines(document.querySelector('.lead')),
      stage: Math.round(u.height), maxLabel: Math.round(Math.max(...labels)), overflowX: document.documentElement.scrollWidth > innerWidth, fonts: document.fonts.check('16px Plex') };
  });
  console.log(`${w}x${h}${scale!==1?' text x'+scale:''}: section ${r.h}px = ${(r.h/(h-56)).toFixed(2)} screens (under a 56px header); H2 ${r.h2L} lines, lead ${r.leadL} lines, drawings/stage ${r.stage}px, tallest label ${r.maxLabel}px${r.overflowX?'; SIDEWAYS OVERFLOW':''}${r.fonts?'':'; FALLBACK FONT'}`);
  if (process.argv[3] && scale===1 && (w===360 || w===1366)) await p.screenshot({ path: f.replace('.html',`-${w}.png`), fullPage: true });
  await ctx.close();
}
await b.close();
