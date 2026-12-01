// Contact sheet: node sheet.mjs <dir-with-svgs> <out.png> [title]
// Renders each SVG large (180px) and small (48/24/16px), with its file name.
import { createRequire } from 'node:module'; const { chromium } = createRequire(import.meta.url)('playwright');
import fs from 'node:fs';
import path from 'node:path';
const [dir, out, title = ''] = process.argv.slice(2);
const files = fs.readdirSync(dir).filter(f => f.endsWith('.svg')).sort();
const cell = f => {
  const svg = fs.readFileSync(path.join(dir, f), 'utf8');
  const uri = 'data:image/svg+xml;base64,' + Buffer.from(svg).toString('base64');
  return `<div class=c><img src="${uri}" width=180 height=180>
  <div class=s><img src="${uri}" width=48 height=48><img src="${uri}" width=24 height=24><img src="${uri}" width=16 height=16>
  <img class=b src="${uri}" width=48 height=48></div><div class=n>${f.replace('.svg','')}</div></div>`;
};
const html = `<html><body style="margin:0;background:#fff;font:12px system-ui">
<style>.g{display:grid;grid-template-columns:repeat(6,200px);gap:8px;padding:16px}.c{border:1px solid #eee;padding:10px;display:flex;flex-direction:column;align-items:center;gap:6px}
.s{display:flex;gap:8px;align-items:center}.b{filter:blur(2.5px)}.n{color:#555;text-align:center;word-break:break-all}h1{font-size:16px;padding:16px 16px 0;margin:0}</style>
<h1>${title}</h1><div class=g>${files.map(cell).join('')}</div></body></html>`;
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 });
await p.setContent(html); await p.screenshot({ path: out, fullPage: true }); await b.close();
console.log(`${files.length} svgs -> ${out}`);
