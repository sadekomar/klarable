// Renders each sketch SVG to PNG with IBM Plex loaded. node render.mjs
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const dir = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(dir, '../../../../..');
const font = (f) => 'file://' + path.join(root, f);
const css = `@font-face{font-family:'IBM Plex Sans';font-weight:400;src:url(${font('brand/handoff/social/fonts/IBMPlexSans-Regular.ttf')})}
@font-face{font-family:'IBM Plex Sans';font-weight:500;src:url(${font('brand/handoff/social/fonts/IBMPlexSans-Medium.ttf')})}
@font-face{font-family:'IBM Plex Sans';font-weight:600;src:url(${font('brand/handoff/social/fonts/IBMPlexSans-SemiBold.ttf')})}
@font-face{font-family:'IBM Plex Mono';font-weight:400 600;src:url(${font('brand/handoff/type/fonts/ibm-plex-mono-500.woff2')})}
body{margin:0}`;
const browser = await chromium.launch();
const page = await browser.newPage();
for (const f of fs.readdirSync(dir).filter((f) => f.endsWith('.svg')).sort()) {
  const svg = fs.readFileSync(path.join(dir, f), 'utf8');
  const [, w, h] = svg.match(/width="(\d+)" height="(\d+)"/);
  await page.setViewportSize({ width: +w, height: +h });
  const tmp = path.join(dir, '.render.html');
  fs.writeFileSync(tmp, `<!doctype html><style>${css}</style>${svg}`);
  await page.goto('file://' + tmp);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: path.join(dir, f.replace('.svg', '.png')) });
  fs.unlinkSync(tmp);
}
await browser.close();
