// Screenshots of /lab/a at 1440x900 and 390x844, full page and key viewports, plus checks:
// console errors, horizontal overflow, and the phone hero's sender line above 667 px at 360x667.
// Run: node docs/landing/design/prototypes/a/tools/shot.js [baseUrl]
const { chromium } = require(process.env.PW || "playwright");
const path = require("path");
const BASE = process.argv[2] || "http://localhost:3110";
const OUT = path.join(__dirname, "..", "shots");
(async () => {
  const browser = await chromium.launch();
  const errors = [];
  for (const [name, w, h] of [["1440", 1440, 900], ["390", 390, 844]]) {
    const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
    page.on("console", (m) => { if (m.type() === "error") errors.push(`${name}: ${m.text()}`); });
    page.on("pageerror", (e) => errors.push(`${name}: ${e.message}`));
    await page.goto(BASE + "/lab/a", { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    await page.addStyleTag({ content: "nextjs-portal{display:none!important}" });
    await page.waitForTimeout(1500);
    const over = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    console.log(name, "overflow px:", over);
    await page.screenshot({ path: `${OUT}/${name}-hero.png` });
    for (const id of ["daily-site-report", "how-it-works", "record", "your-data", "book"]) {
      await page.evaluate((i) => document.getElementById(i).scrollIntoView({ block: "start" }), id);
      await page.waitForTimeout(700);
      await page.screenshot({ path: `${OUT}/${name}-${id}.png` });
    }
    // Interactions in the try-it: go to Delays, change it, then send.
    await page.evaluate(() => document.getElementById("daily-site-report").scrollIntoView({ block: "start" }));
    await page.getByRole("button", { name: /^05?\s*Delays|^Delays$/ }).first().click();
    await page.waitForTimeout(500);
    await page.screenshot({ path: `${OUT}/${name}-try-delays.png` });
    for (let i = 0; i < 2; i++) await page.locator(".la-callout:visible").getByRole("button", { name: /Next/ }).click();
    await page.waitForTimeout(400);
    await page.locator(".la-callout:visible").getByRole("button", { name: /Send as/ }).click();
    await page.waitForTimeout(1200);
    await page.evaluate(() => document.querySelector(".la-sp1").scrollIntoView({ block: "start" }));
    await page.waitForTimeout(300);
    await page.screenshot({ path: `${OUT}/${name}-try-sent.png` });
    for (const [k, label] of [["p2", /Work and delays/], ["p3", /Photos and tomorrow/]]) {
      await page.getByRole("button", { name: label }).click();
      await page.waitForTimeout(600);
      await page.locator(".la-evening").screenshot({ path: `${OUT}/${name}-evening-${k}.png` });
    }
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(300);
    await page.screenshot({ path: `${OUT}/${name}-full.png`, fullPage: true });
    await page.close();
  }
  const p = await browser.newPage({ viewport: { width: 360, height: 667 }, deviceScaleFactor: 1 });
  await p.goto(BASE + "/lab/a", { waitUntil: "networkidle" });
  const y = await p.evaluate(() => { const el = document.querySelector(".la-hero-crop .la-psent"); return el ? el.getBoundingClientRect().bottom : -1; });
  console.log("360x667 sender line bottom:", Math.round(y));
  await p.screenshot({ path: `${OUT}/360-hero.png` });
  console.log(errors.length ? "Console errors:\n" + errors.join("\n") : "No console errors");
  await browser.close();
})();
