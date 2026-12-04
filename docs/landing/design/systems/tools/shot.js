const { chromium } = require('/opt/node-tools/node_modules/playwright');
const dir = '/root/repos/klarable/docs/landing/design/systems';
(async () => {
  const b = await chromium.launch();
  for (const s of (process.argv[2]||'a,b,c').split(',')) for (const w of [1440, 390]) {
    const p = await b.newPage({ viewport: { width: w, height: w === 390 ? 844 : 900 }, deviceScaleFactor: w === 390 ? 2 : 1 });
    const errs = []; p.on('console', m => m.type() === 'error' && errs.push(m.text())); p.on('pageerror', e => errs.push(e.message));
    await p.goto(`file://${dir}/system-${s}.html`); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(1600);
    const ov = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    await p.screenshot({ path: `${dir}/system-${s}-${w}-fold.png` });
    const H = await p.evaluate(() => document.documentElement.scrollHeight);
    await p.setViewportSize({ width: w, height: H }); await p.waitForTimeout(400);
    await p.screenshot({ path: `${dir}/system-${s}-${w}.png` });
    console.log(s, w, 'overflow', ov, errs.join('|'));
    await p.close();
  }
  await b.close();
})();
