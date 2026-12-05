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
    // the photo is a wide band with its credit under it as a quiet caption: no stamp plate, no seal on it
    const photo = await who.locator("figure img").first().boundingBox();
    const caption = await who.getByText("American Colony Photo Dept., Heliopolis, Sharia Masr, 1934. Library of Congress.").boundingBox();
    expect(photo!.width / photo!.height).toBeGreaterThan(2.2);
    expect(caption!.y).toBeGreaterThanOrEqual(photo!.y + photo!.height - 1);
    await expect(who.getByText("1934", { exact: true })).toHaveCount(0);
    await expect(who.getByRole("link", { name: "loc.gov/item/2019713267" })).toHaveAttribute("href", "https://www.loc.gov/item/2019713267/");
    // the drawings are at rest: no entrance, no stagger
    await expect(who.locator("[data-armed]")).toHaveCount(0);
    // a hovered panel takes the wall's colour; nothing lifts
    const panel = who.getByRole("list", { name: "Trades" }).locator(":scope > li").first();
    await panel.scrollIntoViewIfNeeded();
    const box = await panel.boundingBox();
    await panel.hover();
    await page.waitForTimeout(300);
    expect(await panel.evaluate((el) => getComputedStyle(el).backgroundColor)).toBe("rgb(228, 233, 240)");
    expect((await panel.boundingBox())!.y).toBe(box!.y);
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

  test("every trade's line shows without a tap", async ({ page }) => {
    await open(page);
    const who = page.locator("#who-its-for");
    await who.getByRole("list", { name: "Trades" }).scrollIntoViewIfNeeded();
    await expect(who.locator("details")).toHaveCount(0);
    await expect(who.getByText("pipework and ductwork done, pressure tests")).toBeVisible();
    await expect(who.getByText("One site, and you are there every day? A notebook may be enough.")).toBeVisible();
  });

  test("the hero's PDF crop is readable and the Closer stands on the band beside it", async ({ page }) => {
    await open(page);
    const paper = await page.locator("#top [data-page='1']").boundingBox();
    const band = await page.locator("#top [data-band='hero'][data-today]").boundingBox();
    const closer = await page.locator("[data-crew-stage='hero'] > [data-kind='closer']").boundingBox();
    // the crop's text reads at about 10.5 px: the page is drawn at 400 px and scaled to at least 0.72
    expect(paper!.width / 400).toBeGreaterThanOrEqual(0.72);
    expect(Math.abs(closer!.y + closer!.height - band!.y)).toBeLessThanOrEqual(2);
    expect(closer!.x).toBeGreaterThanOrEqual(15);
    // the whole body is clear of the paper, and a tap on it reaches the Closer, not the PDF's link
    expect(closer!.x + closer!.width).toBeLessThanOrEqual(paper!.x);
    await page.evaluate(() => scrollTo(0, 300));
    const c = (await page.locator("[data-crew-stage='hero'] > [data-kind='closer']").boundingBox())!;
    const hit = await page.evaluate(([x, y]) => document.elementFromPoint(x, y)?.closest("[data-kind]")?.getAttribute("data-kind"), [c.x + c.width / 2, c.y + c.height / 2]);
    expect(hit).toBe("closer");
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
