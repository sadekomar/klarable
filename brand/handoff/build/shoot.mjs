// Screenshots: guidelines.html -> guidelines.png, build/do-dont.html -> logo/do-dont.png,
// build/clear-space.html -> logo/clear-space.png, device/reference.html -> device/device.png.
// Also checks that IBM Plex Sans and Plex Mono load in Chromium (type/fonts.css) and no image is broken.
// node build/shoot.mjs   (Playwright + Chromium)
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
let pw; try { pw = require('playwright'); } catch { pw = require('/opt/node-tools/node_modules/playwright'); }
const HO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const browser = await pw.chromium.launch({ args: ['--allow-file-access-from-files'] });
const page = await browser.newPage({ viewport: { width: 1600, height: 1000 }, deviceScaleFactor: 1.5 });
const jobs = [['guidelines.html', 'guidelines.png'], ['build/do-dont.html', 'logo/do-dont.png'], ['build/clear-space.html', 'logo/clear-space.png'], ['device/reference.html', 'device/device.png']];
let ok = true;
for (const [src, out] of jobs) {
  await page.goto('file://' + path.join(HO, src));
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(300);
  const fonts = await page.evaluate(async () => {
    const want = ['600 40px "IBM Plex Sans"', '400 16px "IBM Plex Sans"', '500 15px "IBM Plex Sans"', '400 16px "IBM Plex Mono"'];
    for (const f of want) await document.fonts.load(f);
    return want.map((f) => [f, document.fonts.check(f) && [...document.fonts].some((ff) => f.includes(ff.family.replace(/"/g, '')) && ff.status === 'loaded')]);
  });
  const imgs = await page.evaluate(() => [...document.images].filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.getAttribute('src')));
  const checks = await page.evaluate(() => document.documentElement.dataset.checks || 'n/a');
  console.log(src, 'fonts', JSON.stringify(fonts.map(([f, l]) => (l ? 'ok ' : 'MISSING ') + f)), 'broken images', JSON.stringify(imgs), 'checks', checks);
  if (fonts.some(([, l]) => !l) || imgs.length || checks === 'fail') ok = false;
  await page.screenshot({ path: path.join(HO, out), fullPage: true });
}
await browser.close();
if (!ok) { console.error('SHOOT CHECKS FAILED'); process.exit(1); }
console.log('shots ok');
