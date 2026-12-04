// Lab B screenshots and checks. Run from the worktree root: node docs/landing/design/prototypes/b/tools/shot.js
// Needs the dev server on :3120. Writes PNGs to docs/landing/design/prototypes/b/shots/.
const { chromium } = require("playwright");
const path = require("path");
const OUT = path.join(__dirname, "..", "shots");
const URL = process.env.LAB_URL || "http://localhost:3120/lab/b";

(async () => {
  const browser = await chromium.launch();
  const report = [];
  for (const [w, h, tag] of [[1440, 900, "1440"], [390, 844, "390"], [360, 667, "360"]]) {
    const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
    const errors = [];
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    page.on("pageerror", (e) => errors.push(String(e)));
    await page.goto(URL, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(900);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    report.push({ tag, overflow, errors });
    if (tag === "360") {
      const bottom = await page.evaluate(() => {
        const el = document.querySelector(".lb-hero-m .psent");
        return el ? el.getBoundingClientRect().bottom : null;
      });
      report.push({ tag, senderLineBottom: bottom });
      await page.screenshot({ path: `${OUT}/b-hero-360.png` });
      await page.close();
      continue;
    }
    await page.screenshot({ path: `${OUT}/b-hero-${tag}.png` });
    // scroll through so in-view effects run, then full page
    const H = await page.evaluate(() => document.body.scrollHeight);
    for (let y = 0; y < H; y += 400) {
      await page.evaluate((yy) => window.scrollTo(0, yy), y);
      await page.waitForTimeout(60);
    }
    await page.waitForTimeout(700);
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(300);
    await page.screenshot({ path: `${OUT}/b-full-${tag}.png`, fullPage: true });
    for (const [id, name] of [["#daily-site-report", "try"], ["#how-it-works", "day"], ["#record", "record"], ["#book", "close"]]) {
      await page.evaluate((s) => document.querySelector(s).scrollIntoView({ block: "start" }), id);
      await page.waitForTimeout(700);
      await page.screenshot({ path: `${OUT}/b-${name}-${tag}.png` });
    }
    // Try it: open Manpower, change a value, then send
    await page.evaluate(() => document.querySelector(".lb-try-box").scrollIntoView({ block: "center" }));
    await page.click(".ph-tabs button:nth-of-type(1)");
    await page.click('.step button[aria-label="More: Masons"]');
    await page.waitForTimeout(250);
    await page.screenshot({ path: `${OUT}/b-try-edit-${tag}.png` });
    await page.click(".ph-tabs button:nth-of-type(3)");
    await page.click('.step button[aria-label="More: Delay ends"]');
    await page.waitForTimeout(400);
    await page.screenshot({ path: `${OUT}/b-try-delay-${tag}.png` });
    await page.click("text=Add to report");
    await page.click("text=Send as Eng. Hany");
    await page.waitForTimeout(1200);
    await page.screenshot({ path: `${OUT}/b-try-sent-${tag}.png` });
    // Drag the day: jump to 13:30, then 17:42
    await page.evaluate(() => document.querySelector(".lb-day-grid").scrollIntoView({ block: "center" }));
    await page.click(".lb-steps li:nth-child(4) button");
    await page.waitForTimeout(500);
    await page.screenshot({ path: `${OUT}/b-day-1330-${tag}.png` });
    await page.click(".lb-steps li:nth-child(5) button");
    await page.waitForTimeout(900);
    await page.screenshot({ path: `${OUT}/b-day-sent-${tag}.png` });
    report.push({ tag, errorsAfter: errors.slice() });
    await page.close();
  }
  console.log(JSON.stringify(report, null, 1));
  await browser.close();
})();
