// node shot.js [url]: screenshots of /lab/c at 1440x900 and 390x844, plus overflow and console checks.
const { chromium } = require("playwright");
const path = require("path");
const OUT = path.join(__dirname, "..", "shots");
const URL = process.argv[2] || "http://localhost:3130/lab/c";
(async () => {
  const browser = await chromium.launch();
  for (const [name, w, h] of [["1440", 1440, 900], ["390", 390, 844]]) {
    const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
    const errors = [];
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    page.on("pageerror", (e) => errors.push(String(e)));
    await page.goto(URL, { waitUntil: "networkidle" });
    await page.waitForTimeout(1200);
    await page.screenshot({ path: `${OUT}/${name}-fold.png` });
    const sw = await page.evaluate(() => document.documentElement.scrollWidth);
    // walk the page so lazy images and the wall's lay run
    const total = await page.evaluate(() => document.body.scrollHeight);
    for (let y = 0; y < total; y += h / 2) { await page.evaluate((y) => window.scrollTo(0, y), y); await page.waitForTimeout(120); }
    await page.waitForTimeout(1500);
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(300);
    await page.screenshot({ path: `${OUT}/${name}-full.png`, fullPage: true });
    for (const id of ["try-it", "how-it-works", "record", "book"]) {
      await page.evaluate((id) => document.getElementById(id).scrollIntoView(), id);
      await page.waitForTimeout(1400);
      await page.screenshot({ path: `${OUT}/${name}-${id}.png` });
    }
    console.log(name, "scrollWidth", sw, "errors", JSON.stringify(errors));
    await page.close();
  }
  await browser.close();
})();
