// Measures each section of a mock at phone widths and prints heights in px and in 667 px screens.
// Usage: node measure.mjs mock-strategy.html
import { chromium } from '/opt/node22/lib/node_modules/playwright/index.mjs';
import path from 'node:path';
const file = 'file://' + path.resolve(process.argv[2]);
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
for (const [w,h] of [[375,667],[360,667],[414,715]]) {
  const p = await (await b.newContext({ viewport:{width:w,height:h}, deviceScaleFactor:2, isMobile:true })).newPage();
  await p.goto(file); await p.evaluate(() => document.fonts.ready);
  const r = await p.evaluate(() => {
    const out = [...document.querySelectorAll('[data-s]')].map(e => ({ s:e.dataset.s, top:Math.round(e.getBoundingClientRect().top+scrollY), h:Math.round(e.getBoundingClientRect().height) }));
    const btn = document.querySelector('.hero .btn').getBoundingClientRect();
    const pdf = document.querySelector('.hero .box').getBoundingClientRect();
    const words = document.body.innerText.split(/\s+/).filter(Boolean).length;
    return { H: document.documentElement.scrollHeight, out, btnBottom: Math.round(btn.bottom), pdfTop: Math.round(pdf.top), words };
  });
  console.log(`\n${w}x${h}: total ${r.H}px = ${(r.H/h).toFixed(1)} screens; words ${r.words}; hero button bottom ${r.btnBottom}; hero PDF top ${r.pdfTop}`);
  for (const o of r.out) console.log(`  ${o.s.padEnd(18)} top ${String(o.top).padStart(6)}  h ${String(o.h).padStart(5)}  (${(o.h/h).toFixed(2)} scr) starts on screen ${Math.floor(o.top/h)+1}`);
  if (w===375) await p.screenshot({ path: process.argv[2].replace('.html','-375.png'), fullPage:true });
}
await b.close();
