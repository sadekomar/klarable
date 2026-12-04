// node shot.js [url]: screenshots of /lab/c at 1440x900 and 390x844, plus overflow and console checks.
const { chromium } = require("playwright");
const path = require("path");
const OUT = path.join(__dirname, "..", "shots");
const URL = process.argv[2] || "http://localhost:3130/lab/c";
const only = process.argv[3];
(async () => {
  const browser = await chromium.launch();
  for (const [name, w, h] of [["1440", 1440, 900], ["390", 390, 844]]) {
    if (only && only !== name) continue;
    const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
    const errors = [];
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    page.on("pageerror", (e) => errors.push(String(e)));
    await page.goto(URL, { waitUntil: "networkidle" });
    await page.addStyleTag({ content: "nextjs-portal{display:none!important}" });
    await page.waitForTimeout(1200);
    await page.screenshot({ path: `${OUT}/${name}-fold.png` });
    const sw = await page.evaluate(() => document.documentElement.scrollWidth);
    const total = await page.evaluate(() => document.body.scrollHeight);
    for (let y = 0; y < total; y += h / 2) { await page.evaluate((y) => window.scrollTo(0, y), y); await page.waitForTimeout(100); }
    await page.waitForTimeout(1500);
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(300);
    await page.screenshot({ path: `${OUT}/${name}-full.png`, fullPage: true });
    const shot = async (sel, file, off = 0) => {
      await page.evaluate(([sel, off]) => { const el = document.querySelector(sel); window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - off); }, [sel, off]);
      await page.waitForTimeout(1300);
      await page.screenshot({ path: `${OUT}/${name}-${file}.png` });
    };
    await shot("#who-its-for", "who", 70);
    await shot(".lc-stage", "try-it", 70);
    // walk the try-it: change manpower, add, equipment add, delay add + change, add, photo +, add, send
    const click = async (sel) => { await page.locator(sel).first().click(); await page.waitForTimeout(250); };
    await click('.lc-stage button[aria-label="More: Masons"]');
    await click(".lc-add");
    await page.waitForTimeout(900);
    await shot(".lc-stage", "try-equipment", 70);
    await click(".lc-add");
    await click('.lc-stage button[aria-label="More: To"]');
    await page.waitForTimeout(400);
    await shot(".lc-stage", "try-delays", 70);
    if (name === "390") { await page.evaluate(() => { const el = document.querySelector(".lc-add"); window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 500); }); await page.waitForTimeout(300); }
    await click(".lc-add");
    await page.waitForTimeout(1200);
    if (name === "390") await page.screenshot({ path: `${OUT}/${name}-try-after-add.png` });
    await click(".lc-photo.is-next");
    await click(".lc-add");
    await page.waitForTimeout(900);
    await shot(".lc-stage", "try-review", 70);
    await click(".lc-phone-send .lc-btn");
    await page.waitForTimeout(1800);
    await shot(".lc-stage", "try-sent", 70);
    if (name === "390") await shot(".lc-stage-paper", "try-sent-strip", 300);
    await shot("#how-it-works .lc-day", "day", 96);
    if (name === "1440") await page.locator(".lc-rider").focus();
    else await page.locator("#lc-time").focus();
    await page.keyboard.press("End");
    await page.waitForTimeout(700);
    await page.screenshot({ path: `${OUT}/${name}-day-sent.png` });
    await shot(".lc-plates-scroll", "record", 80);
    await shot(".lc-record-wall", "record-wall", 200);
    await shot("#pricing", "pricing", 70);
    await shot(".lc-price", "pricing-drawing", 120);
    await click(".lc-price-drawing button");
    await page.waitForTimeout(700);
    await page.screenshot({ path: `${OUT}/${name}-pricing-villa.png` });
    await shot("#your-data", "your-data", 70);
    await shot("#book", "book", 70);
    console.log(name, "scrollWidth", sw, "errors", JSON.stringify(errors));
    await page.close();
  }
  await browser.close();
})();
