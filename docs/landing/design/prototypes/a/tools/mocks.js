// Phone mocks for Omar's taste calls (STRATEGY 13.1): each option is the real /lab/a at 390x844, switched by a flag.
// Run: node docs/landing/design/prototypes/a/tools/mocks.js [baseUrl]   (dev server on :3110)
const { chromium } = require(process.env.PW || "playwright");
const path = require("path");
const BASE = process.argv[2] || "http://localhost:3110";
const OUT = path.join(__dirname, "..", "mocks");

// Freeze every running animation at `ms` after it started, so a moment can be compared still.
const freeze = (p, ms) => p.evaluate((t) => document.getAnimations().filter((a) => a.timeline === document.timeline && a.effect?.target?.closest?.(".la-ta")).forEach((a) => { a.pause(); a.currentTime = t; }), ms);
const toId = (p, id, dy = 0) => p.evaluate(([i, d]) => { document.getElementById(i).scrollIntoView({ block: "start" }); window.scrollBy(0, d); }, [id, dy]);
const toSel = (p, sel, dy = 0) => p.evaluate(([s, d]) => { document.querySelector(s).scrollIntoView({ block: "start" }); window.scrollBy(0, d); }, [sel, dy]);

const SHOTS = [
  // T1: hero, product leads (a) or the block leads (b). First screen, at rest after 5 s.
  ...["a", "b"].map((v) => ({ name: `t1-${v}-hero`, q: `?t1=${v}`, wait: 5200 })),
  // T5: the Sent moment, three sizes, each frozen at its peak (920 ms after Send) and at rest.
  ...["small", "middle", "large"].flatMap((v) => [
    { name: `t5-${v}-peak`, q: `?t5=${v}`, send: true, at: 920 },
    { name: `t5-${v}-rest`, q: `?t5=${v}`, send: true, wait: 1800 },
  ]),
  // T7: headline type, on the first screen and at the close.
  ...["a", "b", "c"].flatMap((v) => [
    { name: `t7-${v}-hero`, q: `?t7=${v}`, wait: 5200 },
    { name: `t7-${v}-close`, q: `?t7=${v}`, id: "book", dy: -20 },
  ]),
  // T8: the human art layer. none = as built; a = founders' hand; b = trade line studies; c = both.
  ...["none", "a", "b", "c"].flatMap((v) => [
    { name: `t8-${v}-who`, q: `?t8=${v}`, id: "who-its-for", dy: 40 },
    { name: `t8-${v}-record`, q: `?t8=${v}`, sel: ".la-k04", dy: -150 },
    { name: `t8-${v}-close`, q: `?t8=${v}`, id: "book", dy: -20 },
  ]),
  // Archival plates, yes or no: the How it works opening with and without Breitner.
  { name: "plate-on-how", q: "", id: "how-it-works", dy: -10 },
  { name: "plate-off-how", q: "?plate=off", id: "how-it-works", dy: -10 },
  // T10: the drowsy block at the foot, on or off.
  ...["on", "off"].map((v) => ({ name: `t10-${v}-foot`, q: `?t10=${v}`, bottom: true })),
];

(async () => {
  const only = process.argv[3];
  const browser = await chromium.launch();
  const errors = [];
  for (const s of SHOTS.filter((x) => !only || x.name.startsWith(only))) {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
    page.on("console", (m) => { if (m.type() === "error") errors.push(`${s.name}: ${m.text()}`); });
    page.on("pageerror", (e) => errors.push(`${s.name}: ${e.message}`));
    await page.goto(BASE + "/lab/a" + s.q, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    await page.addStyleTag({ content: "nextjs-portal{display:none!important}" });
    if (s.send) {
      await page.evaluate(() => { location.hash = "#try-tomorrow"; });
      await page.waitForTimeout(400);
      await page.getByRole("button", { name: "Put it back" }).click();
      await page.waitForTimeout(700);
      await page.getByRole("button", { name: /^Send as/ }).click();
      if (s.at !== undefined) { await page.waitForTimeout(30); await freeze(page, s.at); }
      else await page.waitForTimeout(s.wait);
      await page.evaluate(() => { const r = document.querySelector(".la-sentnote.is-sent").getBoundingClientRect(); window.scrollBy(0, r.bottom - 820); });
      await page.waitForTimeout(120);
    } else {
      if (s.id) await toId(page, s.id, s.dy || 0);
      if (s.sel) await toSel(page, s.sel, s.dy || 0);
      if (s.bottom) await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
      await page.waitForTimeout(s.wait || 600);
    }
    const over = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    if (over > 0) errors.push(`${s.name}: horizontal overflow ${over}px`);
    await page.screenshot({ path: `${OUT}/${s.name}.png` });
    await page.close();
  }
  await browser.close();
  console.log(errors.length ? errors.join("\n") : "no console errors, no overflow");
})();
