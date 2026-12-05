// The crew package's checks (CREW-LIFE.md 10 to 12, PAGE.md 3). Run against a dev server (the idle checks shorten
// the sleep timers through the dev-only tuning object):
// V4_BASE=http://localhost:3201 npx playwright test e2e/v4/crew.spec.ts
import { expect, test, type Locator, type Page } from "@playwright/test";

// The server under test; a local switch, not a build input, so it stays out of turbo.json.
// eslint-disable-next-line turbo/no-undeclared-env-vars
const BASE = process.env.V4_BASE ?? "http://localhost:3000";
const PLAY = `${BASE}/v4/crew-playground`;
const HOME = `${BASE}/v4`;

async function open(page: Page, url: string) {
  const errors: string[] = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(String(e)));
  await page.goto(url, { waitUntil: "networkidle" });
  return errors;
}

async function toStage(page: Page, id: string) {
  const stage = page.locator(`[data-crew-stage="${id}"]`);
  await stage.evaluate((el) => window.scrollTo(0, el.getBoundingClientRect().top + scrollY - innerHeight * 0.55));
  await page.waitForSelector(`[data-crew-stage="${id}"][data-live]`, { timeout: 10_000 });
  return stage;
}

/** The highest point (most negative y, px) a member reaches over the next 900 ms. */
const peak = (m: Locator) =>
  m.evaluate(
    (el) =>
      new Promise<number>((done) => {
        let top = 0;
        const t0 = performance.now();
        const f = () => {
          const y = Number(/translate\([^,]+,\s*(-?[\d.]+)px\)/.exec(el.style.transform)?.[1] ?? 0);
          top = Math.min(top, y);
          if (performance.now() - t0 < 900) requestAnimationFrame(f);
          else done(top);
        };
        f();
      }),
  );

const member = (page: Page, stage: string, kind: string) => page.locator(`[data-crew-stage="${stage}"] [data-crew-member][data-kind="${kind}"]`);

test.describe("desktop 1440 x 900", () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test("home: the crew only in its four places, as decoration, server-rendered", async ({ page }) => {
    const errors = await open(page, HOME);
    const ids = await page.locator("[data-crew-stage]").evaluateAll((s) => s.map((n) => n.getAttribute("data-crew-stage")));
    expect(ids.sort()).toEqual(["close", "hero", "owner", "report"]);
    for (const s of await page.locator("[data-crew-stage]").all()) {
      await expect(s).toHaveAttribute("aria-hidden", "true");
      expect(await s.locator("[tabindex], a, button").count()).toBe(0);
    }
    // the close starts asleep, in server HTML
    expect(await page.locator('[data-crew-stage="close"] svg[data-pose="asleep"]').count()).toBe(4);
    expect(errors).toEqual([]);
  });

  test("a press is answered in the same frame; a tap is a poke with a hop", async ({ page }) => {
    const errors = await open(page, PLAY);
    await toStage(page, "play");
    const m = member(page, "play", "counter");
    const box = (await m.boundingBox())!;
    const sy = (t: string) => Number(/scale\([\d.]+,\s*([\d.]+)\)/.exec(t)?.[1]);
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    // the squash is written by the pointerdown handler itself, before any frame: sy 0.98 of the stance (1.035)
    await m.evaluate((el) =>
      el.addEventListener("pointerdown", () => queueMicrotask(() => (el.dataset.pressed = el.style.transform)), { once: true }),
    );
    await page.mouse.down();
    expect(sy((await m.getAttribute("data-pressed")) ?? "")).toBeLessThan(1.02);
    await page.mouse.up();
    expect(await peak(m)).toBeLessThan(-6); // it hopped
    expect(errors).toEqual([]);
  });

  test("Send: the Closer lays today's unit into the slot, and only then says Sent it.", async ({ page }) => {
    await open(page, PLAY);
    await toStage(page, "play");
    await page.evaluate(() => sessionStorage.removeItem("k-crew"));
    const band = page.locator('[data-band="report"][data-today]');
    await expect(band).toHaveAttribute("data-today", "waiting");
    // when the unit goes in, and when the bubble first appears
    const order = page.evaluate(
      () =>
        new Promise<[number, number]>((done) => {
          const b = document.querySelector('[data-band="report"][data-today]')!;
          let filling = 0;
          const t = () => {
            if (!filling && b.getAttribute("data-today") !== "waiting") filling = performance.now();
            if (document.body.innerText.includes("Sent it.")) done([filling, performance.now()]);
            else requestAnimationFrame(t);
          };
          t();
        }),
    );
    await page.getByRole("button", { name: "Send", exact: true }).click();
    const [filling, said] = await order;
    expect(filling).toBeGreaterThan(0);
    expect(said).toBeGreaterThan(filling);
    await expect(band).toHaveAttribute("data-today", "filled", { timeout: 4000 });
    const mem = await page.evaluate(() => sessionStorage.getItem("k-crew"));
    expect(mem).toContain('"sentBig":true');
  });

  test("idle: still, drowsy, asleep in order, then no animation frames at all", async ({ page }) => {
    await open(page, PLAY);
    await toStage(page, "play");
    await page.evaluate(() => {
      const c = (window as unknown as { __crew: { TUNE: Record<string, number> } }).__crew;
      Object.assign(c.TUNE, { still: 300, drowsy: 600, asleep: 1200, sleepStagger: 100, sleepBreath: 500 });
    });
    await page.mouse.move(5, 5);
    await expect(member(page, "play", "planner")).toHaveAttribute("data-mode", "asleep", { timeout: 5000 });
    await expect(member(page, "play", "counter")).toHaveAttribute("data-mode", "asleep", { timeout: 5000 });
    await page.waitForTimeout(1500);
    const frames = () => page.evaluate(() => (window as unknown as { __crew: { world: { frames: number } } }).__crew.world.frames);
    const a = await frames();
    await page.waitForTimeout(1000);
    expect(await frames()).toBe(a);
    // a pointer close by wakes the nearest one
    const box = (await member(page, "play", "closer").boundingBox())!;
    await page.mouse.move(box.x + box.width / 2, box.y - 40, { steps: 4 });
    await expect(member(page, "play", "closer")).not.toHaveAttribute("data-mode", "asleep", { timeout: 2000 });
  });

  test("reduced motion: nothing travels, the end states show", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await open(page, PLAY);
    await toStage(page, "play");
    const m = member(page, "play", "chaser");
    const box = (await m.boundingBox())!;
    await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
    await page.waitForTimeout(200);
    expect(await m.evaluate((el) => el.style.transform)).toMatch(/translate\(0px,\s*0px\)/);
    await page.getByRole("button", { name: "Send", exact: true }).click();
    await expect(page.locator('[data-band="report"][data-today]')).toHaveAttribute("data-today", "filled", { timeout: 1500 });
  });
});

test.describe("phone 390 x 844", () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });

  test("no sideways scroll; bodies are at least 44 px to touch; a tap pokes", async ({ page }) => {
    const errors = await open(page, PLAY);
    await toStage(page, "play");
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
    const m = member(page, "play", "closer");
    const box = (await m.boundingBox())!;
    const pad = await m.evaluate((el) => {
      const s = getComputedStyle(el, "::before");
      return [parseFloat(s.width), parseFloat(s.height)];
    });
    expect(Math.min(...pad)).toBeGreaterThanOrEqual(44);
    await page.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2);
    expect(await peak(m)).toBeLessThan(-4);
    await open(page, HOME);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
    expect(errors).toEqual([]);
  });

  test("a held finger pets: the block leans and settles, it is never lifted", async ({ page }) => {
    await open(page, PLAY);
    await toStage(page, "play");
    const m = member(page, "play", "chaser");
    const box = (await m.boundingBox())!;
    const cdp = await page.context().newCDPSession(page);
    const at = { x: box.x + box.width / 2, y: box.y + box.height / 2 };
    await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [at] });
    const top = peak(m);
    await page.waitForTimeout(700);
    await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
    expect(await top).toBeGreaterThan(-3);
  });
});
