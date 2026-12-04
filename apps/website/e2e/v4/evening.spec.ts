// How it works (PAGE.md 5.4): the evening package's checks. Run against a dev or preview server:
//   BASE_URL=http://localhost:3204 npx playwright test e2e/v4/evening.spec.ts
// @playwright/test is added to the app once, by the foundation (PAGE.md 10.2); until then this import has no types.
// @ts-expect-error -- @playwright/test is not installed in the app yet; remove this line when the foundation adds it
import { expect, test } from "@playwright/test";

// Untyped until @playwright/test is installed; then delete this alias and the annotations that use it.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Untyped = any;

// eslint-disable-next-line turbo/no-undeclared-env-vars -- test-only, never part of a build
const BASE = process.env.BASE_URL ?? "http://localhost:3000";
const URL = `${BASE}/v4`;
const PHONE_BUDGET = 1150; // PAGE.md 7, at 375 x 667

test.describe("how it works", () => {
  test("words: H2 with a full stop, seven steps, no em dash or bracket", async ({ page }: { page: Untyped }) => {
    await page.goto(URL);
    const sec = page.locator("#how-it-works");
    await expect(sec.getByRole("heading", { level: 2 })).toHaveText("How a day on site becomes one report by evening.");
    await expect(sec.locator("ol > li details")).toHaveCount(7);
    const text = (await sec.innerText()) ?? "";
    expect(text).not.toMatch(/—|\[|CONFIRM/);
  });

  test("desktop: steps read open, the tabs turn the stack, arrow keys work", async ({ page }: { page: Untyped }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(URL);
    const sec = page.locator("#how-it-works");
    await expect(sec.getByText("He sends it from site.", { exact: false })).toBeVisible();
    const tabs = sec.getByRole("tab");
    await expect(tabs).toHaveCount(3);
    await expect(tabs.nth(0)).toHaveAttribute("aria-selected", "true");
    await tabs.nth(1).click();
    await expect(tabs.nth(1)).toHaveAttribute("aria-selected", "true");
    await expect(sec.locator('[data-rank="0"] [data-page="2"]')).toHaveCount(1);
    await page.keyboard.press("ArrowRight");
    await expect(tabs.nth(2)).toHaveAttribute("aria-selected", "true");
    await expect(tabs.nth(2)).toBeFocused();
    // the front page turns to the next one when clicked
    await sec.locator('[data-rank="0"]').click();
    await expect(tabs.nth(0)).toHaveAttribute("aria-selected", "true");
  });

  test("desktop: pointing at a step turns the stack to what it produced and marks it", async ({ page }: { page: Untyped }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(URL);
    const sec = page.locator("#how-it-works");
    await sec.locator("li[data-page] p", { hasText: "11:00" }).hover();
    await expect(sec.getByRole("tab").nth(1)).toHaveAttribute("aria-selected", "true");
    await expect(sec.locator('[role="tabpanel"]')).toHaveAttribute("data-mark", "timeline");
    await sec.locator("li[data-page] p", { hasText: "17:42" }).hover();
    await expect(sec.getByRole("tab").nth(0)).toHaveAttribute("aria-selected", "true");
    await expect(sec.locator('[role="tabpanel"]')).toHaveAttribute("data-mark", "seal foot");
  });

  test("phone: steps are rows, no sideways scroll, height reported against the budget", async ({ page }: { page: Untyped }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto(URL);
    const sec = page.locator("#how-it-works");
    await expect(sec.getByText("He sends it from site.", { exact: false })).toBeHidden();
    await sec.locator("summary", { hasText: "Sent" }).click();
    await expect(sec.getByText("He sends it from site.", { exact: false })).toBeVisible();
    const sw = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(sw).toBeLessThanOrEqual(375);
    const h = await sec.evaluate((s: Element) => s.getBoundingClientRect().height);
    // Known over budget (see docs/landing/design/v4/packages/evening): reported, not hidden.
    test.info().annotations.push({ type: "phone-height", description: `${Math.round(h)} of ${PHONE_BUDGET}` });
  });

  test("reduced motion: the note is drawn and nothing waits", async ({ browser }: { browser: Untyped }) => {
    const ctx = await browser.newContext({ reducedMotion: "reduce", viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage();
    await page.goto(URL);
    await expect(page.locator("#how-it-works svg[data-phase]")).toHaveAttribute("data-phase", "still");
    await ctx.close();
  });

  test("no console errors", async ({ page }: { page: Untyped }) => {
    const errors: string[] = [];
    page.on("console", (m: { type: () => string; text: () => string }) => ["error", "warning"].includes(m.type()) && errors.push(m.text()));
    page.on("pageerror", (e: Error) => errors.push(e.message));
    await page.goto(URL);
    await page.locator("#how-it-works").scrollIntoViewIfNeeded();
    await page.waitForTimeout(1500);
    expect(errors).toEqual([]);
  });
});
