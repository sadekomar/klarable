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
    page.on("console", (m) => { if (m.type() === "error" || m.type() === "warning") errors.push(`${name}: ${m.text()}`); });
    page.on("pageerror", (e) => errors.push(`${name}: ${e.message}`));
    await page.goto(BASE + "/lab/a", { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    await page.addStyleTag({ content: "nextjs-portal{display:none!important}" });
    await page.waitForTimeout(1500);
    const over = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    console.log(name, "overflow px:", over);
    await page.screenshot({ path: `${OUT}/${name}-hero.png` });
    if (name === "1440") {
      await page.locator(".la-leaders li").first().hover();
      await page.waitForTimeout(300);
      await page.screenshot({ path: `${OUT}/${name}-hero-leader-hover.png`, clip: { x: 560, y: 60, width: 880, height: 640 } });
      await page.mouse.move(5, 5);
    }
    await page.locator("[data-demo]").nth(1).click();
    await page.waitForTimeout(400);
    await page.screenshot({ path: `${OUT}/${name}-dialog.png` });
    await page.keyboard.press("Escape");
    await page.waitForTimeout(200);
    for (const id of ["daily-site-report", "try", "how-it-works", "record", "pricing", "your-data", "book"]) {
      await page.evaluate((i) => document.getElementById(i).scrollIntoView({ block: "start" }), id);
      await page.waitForTimeout(700);
      await page.screenshot({ path: `${OUT}/${name}-${id}.png` });
    }
    // K-03 at three times, K-05 and the owner's still.
    const k03 = page.locator(".la-k03");
    await k03.scrollIntoViewIfNeeded();
    await page.evaluate(() => document.querySelector(".la-k03").scrollIntoView({ block: "start" }));
    await page.evaluate(() => window.scrollBy(0, -70));
    await page.waitForTimeout(400);
    await page.screenshot({ path: `${OUT}/${name}-day-1100.png` });
    const slider = page.locator(".la-slider input");
    for (const [label, key] of [["1330", ["PageUp"]], ["1742", ["End"]], ["0630", ["Home"]]]) {
      await slider.focus();
      for (const k of key) await page.keyboard.press(k);
      await page.waitForTimeout(700);
      await page.screenshot({ path: `${OUT}/${name}-day-${label}.png` });
    }
    await page.evaluate(() => { document.querySelector(".la-k05").scrollIntoView({ block: "start" }); window.scrollBy(0, -70); });
    await page.waitForTimeout(400);
    await page.screenshot({ path: `${OUT}/${name}-evening.png` });
    await page.evaluate(() => { document.getElementById("owner").scrollIntoView({ block: "start" }); });
    await page.waitForTimeout(400);
    await page.screenshot({ path: `${OUT}/${name}-owner.png` });
    // Interactions in the try-it: step 7, then Delays, then Manpower +2, put it back, then send.
    await page.evaluate(() => document.getElementById("try").scrollIntoView({ block: "start" }));
    await page.locator(".la-slab").nth(6).click();
    await page.waitForTimeout(600);
    await page.evaluate(() => document.getElementById("try").scrollIntoView({ block: "start" }));
    await page.waitForTimeout(300);
    await page.screenshot({ path: `${OUT}/${name}-try-step7.png` });
    if (name === "390") {
      await page.evaluate(() => { const c = document.querySelector(".la-callout-m"); c.scrollIntoView({ block: "center" }); });
      await page.waitForTimeout(300);
      await page.screenshot({ path: `${OUT}/${name}-try-step7-callout.png` });
    }
    await page.locator(".la-slab").nth(5).click();
    await page.waitForTimeout(500);
    await page.locator(".la-callout:visible").scrollIntoViewIfNeeded();
    await page.screenshot({ path: `${OUT}/${name}-try-photos.png` });
    await page.locator(".la-slab").nth(4).click();
    await page.waitForTimeout(500);
    await page.evaluate(() => document.getElementById("try").scrollIntoView({ block: "start" }));
    await page.screenshot({ path: `${OUT}/${name}-try-delays.png` });
    await page.locator(".la-callout:visible").getByRole("button", { name: "More to" }).click();
    await page.locator(".la-slab").nth(1).click();
    await page.waitForTimeout(300);
    for (let k = 0; k < 2; k++) await page.locator(".la-callout:visible").getByRole("button", { name: "More steel fixers" }).click();
    await page.getByRole("button", { name: /^Put it back$/ }).click();
    await page.waitForTimeout(900);
    await page.evaluate(() => document.getElementById("try").scrollIntoView({ block: "start" }));
    await page.waitForTimeout(300);
    await page.screenshot({ path: `${OUT}/${name}-try-together.png` });
    await page.locator(".la-sentnote:visible").getByRole("button", { name: /Send as/ }).click();
    await page.waitForTimeout(1600);
    await page.screenshot({ path: `${OUT}/${name}-try-sent-view.png` });
    await page.evaluate(() => document.getElementById("try").scrollIntoView({ block: "start" }));
    await page.waitForTimeout(300);
    await page.screenshot({ path: `${OUT}/${name}-try-sent.png` });
    // The edit carries down the page: the day, the evening PDF, the owner's row.
    await page.evaluate(() => { document.querySelector(".la-k03").scrollIntoView({ block: "start" }); window.scrollBy(0, -70); });
    await slider.focus();
    await page.keyboard.press("Home");
    for (let k = 0; k < 2; k++) await page.keyboard.press("ArrowRight");
    await page.waitForTimeout(600);
    await page.screenshot({ path: `${OUT}/${name}-day-1020-edited.png` });
    await page.evaluate(() => { document.getElementById("owner").scrollIntoView({ block: "start" }); });
    await page.waitForTimeout(400);
    await page.screenshot({ path: `${OUT}/${name}-owner-edited.png` });
    for (const [k, label] of [["p2", /work and delays/i], ["p3", /photos and tomorrow/i]]) {
      await page.getByRole("button", { name: label }).click();
      await page.waitForTimeout(600);
      await page.locator(".la-k05").screenshot({ path: `${OUT}/${name}-evening-${k}.png` });
    }
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(300);
    await page.screenshot({ path: `${OUT}/${name}-full.png`, fullPage: true });
    await page.close();
  }
  for (const [name, w, h] of [["1440", 1440, 900], ["390", 390, 844]]) {
    const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
    page.on("console", (m) => { if (m.type() === "error" || m.type() === "warning") errors.push(`${name} remind: ${m.text()}`); });
    await page.goto(BASE + "/lab/a?confirm=remind", { waitUntil: "networkidle" });
    await page.addStyleTag({ content: "nextjs-portal{display:none!important}" });
    await page.evaluate(() => document.getElementById("owner").scrollIntoView({ block: "start" }));
    await page.waitForTimeout(500);
    const box0 = await page.locator(".la-opanel ul").boundingBox();
    await page.screenshot({ path: `${OUT}/${name}-owner-remind-0.png` });
    await page.getByRole("button", { name: /Remind/ }).click();
    await page.waitForTimeout(2000);
    const box1 = await page.locator(".la-opanel ul").boundingBox();
    console.log(name, "remind list shift px:", Math.round(box1.y - box0.y));
    await page.screenshot({ path: `${OUT}/${name}-owner-remind.png` });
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
