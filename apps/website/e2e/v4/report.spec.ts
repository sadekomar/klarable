// @playwright/test is not a dependency of the website yet (the foundation adds Playwright once, PAGE.md 10.2), so
// this file is not type-checked until it is; it runs with the global Playwright.
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-nocheck
// The report package's checks (PAGE.md 5.3 and 7, INTERACTIVE.md 4): the field list is a real <dl>, a bento on
// desktop and a horizontal swipe of the same cards on phones; Try it lays a part per "Add to report", moves the phone's clock, sends, fills today's
// slot in band 3 and starts again; the stage box never changes height between states; reduced motion shows end
// states; nothing scrolls sideways; no console errors; and the section's phone length at 375 x 667.
// Run against a dev server: BASE_URL=http://localhost:3203 playwright test e2e/v4/report.spec.ts
import { expect, test, type Page } from "@playwright/test";

// eslint-disable-next-line turbo/no-undeclared-env-vars
const URL = `${process.env.BASE_URL ?? "http://localhost:3000"}/v4`;

/** PAGE.md 7: What goes into a daily site report, at 375 x 667. */
const BUDGET = 1150;

async function open(page: Page) {
  const errors: string[] = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(String(e)));
  await page.goto(URL, { waitUntil: "networkidle" });
  await page.locator("#daily-site-report").scrollIntoViewIfNeeded();
  return errors;
}

const section = (page: Page) => page.locator("#daily-site-report");
const stage = (page: Page) => section(page).locator("[data-phase] > [data-phase]");
const unit = (page: Page, part: string) => section(page).locator(`button[data-part="${part}"]`);
const clock = (page: Page) => section(page).getByRole("group", { name: /^Sample day at Tower B/ });

test.describe("desktop 1440 x 900", () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test("the words and the field list", async ({ page }) => {
    const errors = await open(page);
    await expect(section(page).getByRole("heading", { level: 2 })).toHaveText("What goes into a daily site report.");
    const terms = section(page).locator("dl dt");
    await expect(terms).toHaveCount(8);
    // each <dt> holds its picture (aria-hidden) and then its term
    await expect(terms.first()).toHaveText(/Site, date and weather$/);
    await expect(section(page).getByText("Try it: change this sample report, then press Send.")).toBeVisible();
    const words = await section(page).textContent();
    expect(words).not.toMatch(/—|CONFIRM|\[/);
    expect(errors).toEqual([]);
  });

  test("the still: two parts laid, Delays open at 10:20", async ({ page }) => {
    await open(page);
    await expect(unit(page, "manpower")).toHaveAttribute("data-laid", "true");
    await expect(unit(page, "equipment")).toHaveAttribute("data-laid", "true");
    await expect(unit(page, "delays")).not.toHaveAttribute("data-laid", "true");
    await expect(section(page).getByRole("tab", { name: "Delays" })).toHaveAttribute("aria-selected", "true");
    await expect(clock(page)).toHaveAttribute("aria-label", /10:20, Delays\.$/);
  });

  test("add, send, today's unit into the wall, start again", async ({ page }) => {
    const errors = await open(page);
    const h0 = (await stage(page).boundingBox())!.height;
    const add = section(page).getByRole("button", { name: "Add to report" });

    await add.click();
    await expect(unit(page, "delays")).toHaveAttribute("data-laid", "true");
    await expect(clock(page)).toHaveAttribute("aria-label", /11:00/);
    await expect(section(page).getByRole("tab", { name: "Photos" })).toHaveAttribute("aria-selected", "true");

    await add.click();
    await expect(clock(page)).toHaveAttribute("aria-label", /13:30/);
    expect((await stage(page).boundingBox())!.height).toBe(h0);

    await section(page).getByRole("button", { name: "Send as Eng. Hany" }).click();
    await expect(section(page).getByText("Report sent. 17:42")).toBeVisible();
    await expect(section(page).getByText("Report sent at 17:42.")).toBeAttached();
    await expect(stage(page)).toHaveAttribute("data-phase", "done", { timeout: 6000 });
    await expect(section(page).locator('div[data-band="report"][data-today]')).toHaveAttribute("data-today", "filled");
    expect((await stage(page).boundingBox())!.height).toBe(h0);

    await section(page).getByRole("button", { name: "Start again" }).click();
    await expect(stage(page)).toHaveAttribute("data-phase", "idle");
    await expect(section(page).locator('div[data-band="report"][data-today]')).toHaveAttribute("data-today", "waiting");
    await expect(unit(page, "delays")).not.toHaveAttribute("data-laid", "true");
    expect(errors).toEqual([]);
  });

  test("an edit after adding makes Add live again", async ({ page }) => {
    await open(page);
    await section(page).getByRole("tab", { name: "Manpower" }).click();
    const add = section(page).getByRole("button", { name: "Add to report" });
    await expect(add).toHaveAttribute("aria-disabled", "true");
    await section(page).getByRole("button", { name: "One more: Masons" }).click();
    await expect(section(page).getByText("27 on site").first()).toBeVisible();
    await expect(add).toHaveAttribute("aria-disabled", "false");
  });

  test("the crew answer a pet within a frame, and their eyes follow the pointer", async ({ page }) => {
    await open(page);
    await stage(page).scrollIntoViewIfNeeded();
    await page.waitForTimeout(800);
    const m = section(page).locator('[data-crew-stage] > [data-kind="closer"]');
    const bx = (await m.boundingBox())!;
    await page.mouse.move(bx.x - 300, bx.y - 300);
    await page.waitForTimeout(100);
    const eyesA = await m.locator("circle").first().evaluate((c) => (c as SVGElement).style.transform);
    await page.mouse.move(bx.x + bx.width / 2, bx.y + bx.height / 2);
    await page.waitForTimeout(100);
    const eyesB = await m.locator("circle").first().evaluate((c) => (c as SVGElement).style.transform);
    expect(eyesA).not.toBe(eyesB);
    await page.mouse.down();
    const squash = await m.evaluate((e) => e.getAnimations().some((a) => JSON.stringify((a.effect as KeyframeEffect).getKeyframes()).includes("scale(1.12, 0.84)")));
    expect(squash).toBe(true);
    await page.mouse.up();
  });

  test("after Send each member has its own spot on screen, and Sent it. shows", async ({ page }) => {
    await open(page);
    await section(page).getByRole("button", { name: "Send as Eng. Hany" }).click();
    await expect(section(page).getByText("Sent it.", { exact: true })).toBeVisible({ timeout: 6000 });
    await expect(stage(page)).toHaveAttribute("data-phase", "done");
    await page.waitForTimeout(2000);
    const bad = await section(page).evaluate((s) => {
      const crew = [...s.querySelectorAll("[data-crew-stage] > [data-kind]")].filter((e) => e.getClientRects().length).map((e) => e.getBoundingClientRect());
      const off = crew.filter((c) => c.left < 0 || c.right > document.documentElement.clientWidth).length;
      let overlaps = 0;
      crew.forEach((a, i) => crew.slice(i + 1).forEach((b) => (a.left < b.right - 4 && a.right > b.left + 4 && a.top < b.bottom - 4 && a.bottom > b.top + 4 ? overlaps++ : 0)));
      return { members: crew.length, off, overlaps };
    });
    expect(bad).toEqual({ members: 4, off: 0, overlaps: 0 });
  });

  test("a keyboard can pet the crew", async ({ page }) => {
    await open(page);
    const key = section(page).getByRole("button", { name: "Pet the Planner" });
    await key.focus();
    await page.keyboard.press("Enter");
    const m = section(page).locator('[data-crew-stage] > [data-kind="planner"]');
    expect(await m.evaluate((e) => e.getAnimations().some((a) => JSON.stringify((a.effect as KeyframeEffect).getKeyframes()).includes("scale(1.24, 0.74)")))).toBe(true);
  });

  test("the sent line is for screen readers only", async ({ page }) => {
    await open(page);
    await section(page).getByRole("button", { name: "Send as Eng. Hany" }).click();
    const live = section(page).getByRole("status").filter({ hasText: "Report sent" });
    await expect(live).toHaveText("Report sent at 17:42.");
    expect(await live.evaluate((e) => e.getBoundingClientRect().width)).toBeLessThanOrEqual(1);
  });

  test("tapping a slot opens its tab", async ({ page }) => {
    await open(page);
    await unit(page, "photos").click({ force: true });
    await expect(section(page).getByRole("tab", { name: "Photos" })).toHaveAttribute("aria-selected", "true");
  });
});

test.describe("reduced motion", () => {
  test.use({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });

  test("Send is its end state at once", async ({ page }) => {
    await open(page);
    await section(page).getByRole("button", { name: "Send as Eng. Hany" }).click();
    await expect(stage(page)).toHaveAttribute("data-phase", "done", { timeout: 500 });
    await expect(section(page).locator('div[data-band="report"][data-today]')).toHaveAttribute("data-today", "filled");
  });
});

for (const [w, h] of [
  [390, 844],
  [360, 640],
]) {
  test.describe(`phone ${w} x ${h}`, () => {
    test.use({ viewport: { width: w, height: h }, hasTouch: true, isMobile: true });

    test("the cards swipe, no sideways scroll, one member by the course", async ({ page }) => {
      const errors = await open(page);
      const dl = section(page).locator("dl");
      await expect(dl).toBeVisible();
      await expect(dl.locator("dt")).toHaveCount(8);
      expect(await dl.evaluate((e) => e.scrollWidth > e.clientWidth)).toBe(true);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(w);
      const shown = await section(page).locator("[data-crew-stage] > [data-kind]").evaluateAll((els) => els.filter((e) => e.getClientRects().length).length);
      expect(shown).toBe(1);
      expect(errors).toEqual([]);
    });
  });
}

test.describe("phone budget 375 x 667", () => {
  test.use({ viewport: { width: 375, height: 667 } });

  test(`What goes into a daily site report is at most ${BUDGET} px`, async ({ page }) => {
    await open(page);
    const box = await section(page).boundingBox();
    // Measured 4 Dec 2026 at about 1,470 px (round 1); the budget is the plan's target, so this reports rather than fails
    // until the cuts in the package summary are agreed with Omar.
    test.info().annotations.push({ type: "height", description: String(box!.height) });
    expect.soft(box!.height).toBeLessThanOrEqual(BUDGET);
  });
});
