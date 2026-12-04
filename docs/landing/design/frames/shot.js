// Screenshots the six frames and runs the first-screen check. node shot.js
const { chromium } = require('/opt/node-tools/node_modules/playwright');
const dir = __dirname;
(async () => {
  const b = await chromium.launch();
  for (const d of ['a', 'b', 'c']) {
    for (const w of [1440, 390]) {
      const p = await b.newPage({ viewport: { width: w, height: w === 390 ? 844 : 900 }, deviceScaleFactor: w === 390 ? 2 : 1 });
      const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push(m.text()));
      await p.goto(`file://${dir}/${d}.html`); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(500);
      const ov = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      await p.screenshot({ path: `${dir}/${d}-hero-${w}.png` });
      await p.locator('#sp1').screenshot({ path: `${dir}/${d}-sp1-${w}.png` });
      console.log(d, w, 'overflow', ov, errs.join('|') || 'no errors');
      await p.close();
    }
    // First-screen check: the sender line must end above 667 px at 360 px wide.
    const p = await b.newPage({ viewport: { width: 360, height: 667 } });
    await p.goto(`file://${dir}/${d}.html`); await p.evaluate(() => document.fonts.ready);
    const r = await p.evaluate(() => { const el = [...document.querySelectorAll('.pdf.crop .psent')].find(e => e.offsetParent); return el ? el.getBoundingClientRect().bottom : -1; });
    console.log(d, '360x667 sender line bottom', Math.round(r), r > 0 && r <= 667 ? 'PASS' : 'FAIL');
    await p.close();
  }
  await b.close();
})();
