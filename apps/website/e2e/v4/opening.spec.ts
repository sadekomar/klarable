// @playwright/test is not a dependency of the website yet (the foundation adds Playwright once, PAGE.md 10.2), so
// this file is not type-checked until it is; it runs with the global Playwright.
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-nocheck
// The opening package's checks (PAGE.md 5.1, 5.2, 7 and 8): the hero reads at 1366 x 768 with the band in view,
// the PDF is the largest object, the risk strip follows, Who it's for opens its trades on phones, nothing scrolls
// sideways, no console errors, and the package stays inside its phone budgets at 375 x 667.
// Run against a dev server: BASE_URL=http://localhost:3202 playwright test e2e/v4/opening.spec.ts
import { expect, test, type Page } from "@playwright/test";

// eslint-disable-next-line turbo/no-undeclared-env-vars
const URL = `${process.env.BASE_URL ?? "http://localhost:3000"}/v4`;

/** PAGE.md 7: header, hero and risk strip 860 px; Who it's for 840 px, at 375 x 667. */
const BUDGET = { hero: 860, who: 840 };

async function open(page: Page) {
  const errors: string[] = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(String(e)));
  await page.goto(URL, { waitUntil: "networkidle" });
  return errors;
}

test.describe("desktop 1366 x 768", () => {
  test.use({ viewport: { width: 1366, height: 768 } });

  test("the hero reads in one screen, the PDF is the largest object", async ({ page }) => {
    const errors = await open(page);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Your site engineers send the daily report. You read it by evening.");
    await expect(page.getByRole("button", { name: "Book a 30-minute demo" }).last()).toBeVisible();
    await expect(page.getByRole("link", { name: "See a sample daily report" })).toHaveAttribute("href", "#how-it-works");
    await expect(page.getByText("Sample company and invented data.").first()).toBeVisible();
    // the risk strip's line stands where the status line would be, under the actions
    await expect(page.locator("#top [data-risk-strip]")).toHaveText("Start with one site.");
    await expect(page.getByText("no email needed")).toHaveCount(0);

    const pdf = await page.locator("#top [data-page='1']").boundingBox();
    const band = await page.locator("#top [data-band='hero'][aria-hidden]").last().boundingBox();
    expect(pdf).not.toBeNull();
    expect(band).not.toBeNull();
    // the PDF stands on the band, and the band is in the first screen
    expect(Math.abs(pdf!.y + pdf!.height - band!.y)).toBeLessThanOrEqual(2);
    expect(band!.y + 20).toBeLessThan(768);
    // the four crew together are much smaller than the PDF (PAGE.md 5.1)
    const crew = await page.locator("#top [data-crew-stage='hero'] > [data-kind] > svg").evaluateAll((els) =>
      els.reduce((n, el) => {
        const r = el.getBoundingClientRect();
        return n + r.width * r.height;
      }, 0),
    );
    expect(crew).toBeLessThan((pdf!.width * pdf!.height) / 4);
    await expect(page.locator("[data-crew-stage='hero']")).toHaveAttribute("aria-hidden", "true");
    // the copy column sits on the crew: no dead gap between the risk line and the crew
    const line = await page.locator("#top [data-risk-strip]").boundingBox();
    const stage = await page.locator("#top [data-crew-stage='hero']").boundingBox();
    expect(stage!.y - (line!.y + line!.height)).toBeLessThanOrEqual(48);
    expect(errors).toEqual([]);
  });

  test("Who it's for shows every trade's line", async ({ page }) => {
    await open(page);
    const who = page.locator("#who-its-for");
    await who.locator("[data-band='who']").scrollIntoViewIfNeeded();
    const trades = who.getByRole("list", { name: "Trades" }).locator(":scope > li");
    await expect(trades).toHaveCount(6);
    await expect(who.getByText("pipework and ductwork done, pressure tests")).toBeVisible();
    await expect(who.getByText("panels installed by elevation and floor, brackets, sealant, access")).toBeVisible();
    await expect(who.getByRole("link", { name: "Tell us your city" })).toHaveAttribute("href", /^mailto:contact@klarable\.com\?subject=/);
    await expect(who.locator("[data-band='who']")).toHaveAttribute("data-lay", "laid", { timeout: 3000 });
    // the bento squares up: the photo's plate and the trades end on one line, and the plate is as wide as the photo
    const plate = await who.locator("figure").boundingBox();
    const list = await who.getByRole("list", { name: "Trades" }).boundingBox();
    expect(Math.abs(plate!.y + plate!.height - (list!.y + list!.height))).toBeLessThanOrEqual(1);
    const crop = await who.locator("figure > div").first().boundingBox();
    const stamp = await who.locator("figure figcaption > p").boundingBox();
    expect(Math.abs(crop!.width - stamp!.width)).toBeLessThanOrEqual(1);
  });
});

test.describe("phone 375 x 667", () => {
  test.use({ viewport: { width: 375, height: 667 }, hasTouch: true, isMobile: true });

  test("inside the phone budgets, no sideways scroll", async ({ page }) => {
    const errors = await open(page);
    const m = await page.evaluate(() => {
      // the risk strip's line is inside the hero now, so the hero's foot (its band) ends the budget
      const hero = document.querySelector("#top")!.getBoundingClientRect();
      const who = document.querySelector("#who-its-for")!.getBoundingClientRect();
      return { hero: hero.bottom + scrollY, who: who.height, sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth };
    });
    expect(m.sw).toBe(m.cw);
    expect(m.hero).toBeLessThanOrEqual(BUDGET.hero);
    expect(m.who).toBeLessThanOrEqual(BUDGET.who);
    // only the Closer on phones
    await expect(page.locator("[data-crew-stage='hero'] > [data-kind]:visible")).toHaveCount(1);
    expect(errors).toEqual([]);
  });

  test("the trades are rows that open", async ({ page }) => {
    await open(page);
    const row = page.locator("#who-its-for details").filter({ hasText: "MEP" });
    const line = row.getByText("pipework and ductwork done, pressure tests");
    await expect(line).toBeHidden();
    await row.locator("summary").tap();
    await expect(line).toBeVisible();
  });
});

test.describe("reduced motion", () => {
  test.use({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });

  test("every band is already built", async ({ page }) => {
    await open(page);
    await expect(page.locator("[data-band='who']")).toHaveAttribute("data-lay", "laid");
    await expect(page.locator("[data-band='hero'][data-today]")).toHaveAttribute("data-today", "lowered");
  });
});
