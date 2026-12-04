import fs from "node:fs"; import path from "node:path"; import pw from "/opt/node-tools/node_modules/playwright/index.js"; const { chromium } = pw;
const OUT = process.argv[2], F = "/root/repos/klarable/brand/handoff/type/fonts/";
const css = `@font-face{font-family:"IBM Plex Sans";src:url(file://${F}ibm-plex-sans-var-latin.woff2) format("woff2");font-weight:100 700}
@font-face{font-family:"IBM Plex Mono";src:url(file://${F}ibm-plex-mono-400.woff2) format("woff2")}body{margin:0}svg{display:block;width:100%;height:auto}`;
const b = await chromium.launch(); const p = await b.newPage({ deviceScaleFactor: 1 });
for (const n of fs.readdirSync(OUT).filter(n=>n.endsWith(".svg")).sort()) {
  const svg = fs.readFileSync(path.join(OUT,n),"utf8"); const vb = svg.match(/viewBox="0 0 (\d+) (\d+)"/);
  await p.setViewportSize({ width: +vb[1], height: +vb[2] });
  const html = path.join(process.argv[3], "r.html"); fs.writeFileSync(html, `<style>${css}</style>${svg}`);
  await p.goto("file://"+html); await p.evaluate(()=>document.fonts.ready); await p.waitForTimeout(150);
  await p.screenshot({ path: path.join(OUT, n.replace(".svg",".png")) });
}
await b.close(); console.log("rendered");
