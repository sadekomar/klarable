// Phone mocks for Omar's taste calls: each option is the real lab page at 390 x 844, switched by query param.
// Run from the worktree root with the dev server on :3120: node docs/landing/design/prototypes/b/tools/mocks.js [filter]
const { chromium } = require("playwright");
const path = require("path");
const OUT = path.join(__dirname, "..", "mocks");
const BASE = process.env.LAB_URL || "http://localhost:3120/lab/b";
const only = process.argv[2];

const top = async (p) => p.evaluate(() => window.scrollTo(0, 0));
const at = (sel, block = "start", dy = 0) => async (p) => {
  await p.evaluate(([s, b, d]) => {
    document.querySelector(s).scrollIntoView({ block: b });
    window.scrollBy(0, d);
  }, [sel, block, dy]);
};
const sendTry = async (p) => {
  await p.evaluate(() => document.querySelector(".lb-try-ph .ph-foot").scrollIntoView({ block: "end" }));
  await p.waitForTimeout(300);
  await p.click("text=Send as Eng. Hany");
  await p.waitForTimeout(1500);
};

const MOCKS = [
  ["t1-a-product", "?t1=a", top],
  ["t1-b-character", "?t1=b", top],
  ["t5-small", "?t5=small", sendTry],
  ["t5-middle", "?t5=middle", sendTry],
  ["t5-large", "?t5=large", sendTry],
  ["t7-a-plex-sans", "?t7=a", top],
  ["t7-b-plex-serif", "?t7=b", top],
  ["t7-c-slab", "?t7=c", top],
  ["t8-plate-close", "?t8=plate", at("#lb-close-h", "start", -260)],
  ["t8-hand-close", "?t8=hand", at("#lb-close-h", "start", -260)],
  ["t8-hand-day", "?t8=hand", at(".lb-steps", "start", -60)],
  ["t8-plate-bento", "?t8=plate", at("#who-its-for", "start", 40)],
  ["t8-drawn-bento", "?t8=drawn", at("#who-its-for", "start", 40)],
  ["t10-on", "?t10=on", at(".lb-foot", "end")],
  ["t10-off", "?t10=off", at(".lb-foot", "end")],
  ["art-painting", "?art=painting", at(".lb-hero-m", "end", 40)],
  ["art-photo", "?art=photo", at(".lb-hero-m", "end", 40)],
  ["art-none", "?art=none", at(".lb-hero-m", "end", 40)],
];

(async () => {
  const browser = await chromium.launch();
  const report = [];
  for (const [name, q, act] of MOCKS) {
    if (only && !name.startsWith(only)) continue;
    const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
    const errors = [];
    page.on("console", (m) => m.type() === "error" && errors.push(m.text().slice(0, 200)));
    page.on("pageerror", (e) => errors.push(String(e)));
    await page.goto(BASE + q, { waitUntil: "networkidle" });
    await page.addStyleTag({ content: "nextjs-portal{display:none!important}" });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(600);
    await act(page);
    await page.waitForTimeout(name.startsWith("t10") ? 2600 : 900);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    await page.screenshot({ path: `${OUT}/b-${name}-390.png` });
    report.push({ name, overflow, errors });
    await page.close();
  }
  await browser.close();
  console.log(JSON.stringify(report, null, 1));
})();
