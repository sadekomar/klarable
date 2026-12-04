// Measures whether each phone header variant fits without overlap, at several widths and text scales.
import { chromium } from '/opt/node22/lib/node_modules/playwright/index.mjs';
import path from 'node:path';
const file = 'file://' + path.resolve(process.argv[2]);
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
for (const scale of [1, 1.15, 1.3]) for (const w of [320, 360, 375, 414]) {
  const p = await (await b.newContext({ viewport:{width:w,height:700}, deviceScaleFactor:2, isMobile:true })).newPage();
  await p.goto(file); await p.evaluate(() => document.fonts.ready);
  await p.addStyleTag({ content: `html{font-size:${scale*100}%} a.l,.menu{font-size:${16*scale}px!important}.btn{font-size:${15*scale}px!important}` });
  const r = await p.evaluate(() => [...document.querySelectorAll('header')].map(h => {
    const bar = h.querySelector('.bar'); const wm = h.querySelector('.wm').getBoundingClientRect(); const rr = h.querySelector('.r').getBoundingClientRect();
    const kids=[...h.querySelector('.r').children]; kids.forEach(k=>k.style.flex='none'); const need = Math.round(h.querySelector('.wm').getBoundingClientRect().width + kids.reduce((a,k)=>a+k.getBoundingClientRect().width,0) + 4*(kids.length-1) + 8 + 32);
    return `${h.dataset.v}: needs ${need}px, ${need <= innerWidth ? 'fits' : 'OVERFLOWS'}; font ${document.fonts.check('16px "IBM Plex Sans"')?'Plex':'fallback'}`;
  }));
  console.log(`w=${w} text x${scale}: ` + r.join(' | '));
  if (w===360 && scale===1) await p.screenshot({ path: 'header-360.png', clip:{x:0,y:0,width:360,height:260} });
}
await b.close();
