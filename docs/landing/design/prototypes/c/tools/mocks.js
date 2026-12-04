// node mocks.js [base]: phone mocks (390x844) of Omar's taste calls, each the real /lab/c with a query param.
// Writes to ../mocks/ and prints scroll width and console errors per mock.
const { chromium } = require(process.env.PW || "playwright");
const path = require("path");
const OUT = path.join(__dirname, "..", "mocks");
const BASE = process.argv[2] || "http://localhost:3130/lab/c";
const only = process.argv[3];

const fold = async () => {};
const at = (sel, off, wait = 1300) => async (page) => {
  await page.evaluate(([sel, off]) => { const el = document.querySelector(sel); window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - off); }, [sel, off]);
  await page.waitForTimeout(wait);
};
const sent = async (page) => {
  const click = async (sel) => { await page.locator(sel).first().click(); await page.waitForTimeout(260); };
  for (let i = 0; i < 4; i++) { await click(".lc-add"); await page.waitForTimeout(700); }
  await click(".lc-phone-send .lc-btn");
  await page.waitForTimeout(2000);
  await at(".lc-stage", 58)(page);
};
const close = at(".lc-close", -40, 1600);

const MOCKS = [
  ["t1-a-product-leads", "t1=a", fold],
  ["t1-b-character-leads", "t1=b", fold],
  ["t5-small", "t5=small", sent],
  ["t5-middle", "t5=middle", sent],
  ["t5-large", "t5=large", sent],
  ["t6-on-laying", "t6=on", at(".lc-record-wall", 300, 170)],
  ["t6-on-laid", "t6=on", at(".lc-record-wall", 300, 1600)],
  ["t6-off", "t6=off", at(".lc-record-wall", 300, 170)],
  ["t7-sans", "t7=sans", fold],
  ["t7-serif", "t7=serif", fold],
  ["t7-slab", "t7=slab", fold],
  ["t7-slab-close", "t7=slab", close],
  ["t8-plate", "t8=plate", at("#who-its-for", 70)],
  ["t8-a-hand", "t8=a", close],
  ["t8-b-drawn", "t8=b", at(".lc-trades", 80)],
  ["t10-on", "t10=on", close],
  ["t10-off", "t10=off", close],
];

(async () => {
  const browser = await chromium.launch();
  for (const [name, q, go] of MOCKS) {
    if (only && !name.startsWith(only)) continue;
    const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
    const errors = [];
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    page.on("pageerror", (e) => errors.push(String(e)));
    await page.goto(`${BASE}?${q}`, { waitUntil: "networkidle" });
    await page.addStyleTag({ content: "nextjs-portal{display:none!important}" });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(1200);
    await go(page);
    await page.screenshot({ path: `${OUT}/${name}.png` });
    const sw = await page.evaluate(() => document.documentElement.scrollWidth);
    console.log(name, "scrollWidth", sw, "errors", JSON.stringify(errors));
    await page.close();
  }
  await browser.close();
})();
