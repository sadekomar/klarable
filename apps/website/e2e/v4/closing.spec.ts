// The closing package's checks (PAGE.md 5.7 to 5.10, 7 and 8): pricing, your data, questions and the close.
// Run against a dev or production server: V4_BASE=http://localhost:3206 npx playwright test e2e/v4/closing.spec.ts
import { expect, test, type Page } from "@playwright/test";

// The server under test; a local switch, not a build input, so it stays out of turbo.json.
// eslint-disable-next-line turbo/no-undeclared-env-vars
const BASE = process.env.V4_BASE ?? "http://localhost:3000";
const URL = `${BASE}/v4`;
const SECTIONS = ["your-data", "questions", "book"] as const;
/** PAGE.md 7: the closing sections' phone budgets at 375 x 667 (pricing is not on the page until it has a number).
 *  Round 1 moved 80 px from questions and 20 px from the close to your data, so the ledger's three promises show
 *  open on phones; the three together keep PAGE.md's 2,340. */
const BUDGET = { "your-data": 1000, questions: 720, book: 620 } as const;

async function open(page: Page) {
  const errors: string[] = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(String(e)));
  await page.goto(URL, { waitUntil: "networkidle" });
  return errors;
}

test.describe("desktop 1440 x 900", () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test("the sections are there, in order, with the page's word rules", async ({ page }) => {
    const errors = await open(page);
    const ids = await page.locator("main > section").evaluateAll((s) => s.map((n) => n.id));
    const at = SECTIONS.map((id) => ids.indexOf(id));
    expect(at.every((i) => i >= 0)).toBe(true);
    expect([...at].sort((a, b) => a - b)).toEqual(at);
    // Pricing ships only with a number (COPY.md 9, B3).
    expect(ids.includes("pricing")).toBe(false);

    for (const id of SECTIONS) {
      const words = await page.locator(`#${id}`).innerText();
      expect(words, `${id}: no brackets`).not.toMatch(/[[\]]/);
      expect(words, `${id}: no CONFIRM`).not.toMatch(/CONFIRM/);
      expect(words, `${id}: no em dash`).not.toMatch(/—/);
      for (const h of await page.locator(`#${id} :is(h2, h3)`).allInnerTexts()) {
        expect(h.trim(), "headlines end with a full stop or a question mark").toMatch(/[.?]$/);
      }
    }
    expect(errors).toEqual([]);
  });

  test("questions: every answer open, each H3 with its id, FAQPage data matches the page", async ({ page }) => {
    await open(page);
    const rows = page.locator("#questions details[data-fold]");
    const n = await rows.count();
    expect(n).toBeGreaterThan(0);
    for (let i = 0; i < n; i++) {
      await expect(rows.nth(i).locator("p")).toBeVisible();
      expect(await rows.nth(i).getAttribute("id")).toMatch(/^q-/);
    }
    const schema = JSON.parse((await page.locator('#questions script[type="application/ld+json"]').textContent()) ?? "{}");
    expect(schema["@type"]).toBe("FAQPage");
    expect(schema.mainEntity.length).toBe(n);
    // A summary is a heading on desktop, not a toggle.
    await rows.first().locator("summary").click();
    await expect(rows.first().locator("p")).toBeVisible();
  });

  test("your data: the ledger and the Lachaise plate with its credit", async ({ page }) => {
    await open(page);
    await expect(page.locator("#your-data dl dd").first()).toBeVisible();
    await expect(page.locator("#your-data figure img")).toHaveAttribute("src", /lachaise/);
    await expect(page.locator("#your-data figcaption")).toContainText("Lachaise, Interior Decorator");
    await expect(page.locator('#your-data a[href^="/about#"]')).toHaveCount(2);
  });

  test("close: the Closer stomps today's unit, then four asleep with the Closer over it", async ({ page }) => {
    await open(page);
    const wall = page.locator("#book [data-close-wall]");
    expect(await wall.getAttribute("data-unit")).toBeNull();
    await page.locator("#book").scrollIntoViewIfNeeded();
    await page.locator("#book [data-band='close'][data-lay]").scrollIntoViewIfNeeded();
    await expect(wall).toHaveAttribute("data-unit", "pat", { timeout: 2000 });
    await page.waitForTimeout(2200);
    const stage = page.locator('#book [data-crew-stage="close"]');
    await expect(stage).toHaveAttribute("data-start", "asleep");
    await expect(stage).toHaveAttribute("aria-hidden", "true");
    expect(await stage.locator(":scope > span[data-kind]").evaluateAll((m) => m.map((n) => n.getAttribute("data-kind")))).toEqual([
      "planner",
      "counter",
      "chaser",
      "closer",
    ]);
    const closer = await stage.locator(':scope > span[data-kind="closer"] svg').first().boundingBox();
    const slot = await page
      .locator("#book [data-band='close'][data-lay] [data-slot]")
      .evaluateAll((els) => els.map((e) => e.getBoundingClientRect()).find((r) => r.width > 0));
    expect(closer && slot).toBeTruthy();
    const dx = Math.abs(closer!.x + closer!.width / 2 - (slot!.left + slot!.width / 2));
    expect(dx, "the Closer stands over today's unit").toBeLessThan(4);
    for (const p of await stage.locator(":scope > span[data-kind]").evaluateAll((m) => m.map((n) => n.getAttribute("data-pose")))) {
      expect(p).toBe("asleep");
    }
  });

  test("close: a pointer coming near wakes them; rubbing one pets it", async ({ page }) => {
    await open(page);
    await page.locator("#book [data-band='close'][data-lay]").scrollIntoViewIfNeeded();
    const counter = page.locator('#book [data-crew-stage="close"] > span[data-kind="counter"]');
    await expect(counter).toHaveAttribute("data-pose", "asleep");
    const b = (await counter.boundingBox())!;
    await page.mouse.move(b.x - 200, b.y - 200);
    await page.mouse.move(b.x + b.width / 2, b.y - 60, { steps: 6 });
    await expect(counter).toHaveAttribute("data-pose", "awake");
    for (let i = 0; i < 6; i++) {
      await page.mouse.move(b.x + b.width - 16, b.y + b.height / 2, { steps: 4 });
      await page.mouse.move(b.x + 16, b.y + b.height / 2, { steps: 4 });
    }
    await expect(counter).toHaveAttribute("data-pose", "petted");
    await page.mouse.move(b.x + b.width / 2, b.y - 60);
    await expect(counter).toHaveAttribute("data-pose", "awake");
  });

  test("close: pet the Closer and let go, and it pats today's unit and goes back to sleep", async ({ page }) => {
    await open(page);
    await page.locator("#book [data-band='close'][data-lay]").scrollIntoViewIfNeeded();
    await page.waitForTimeout(2200);
    const closer = page.locator('#book [data-crew-stage="close"] > span[data-kind="closer"]');
    const b = (await closer.boundingBox())!;
    await page.mouse.move(b.x + b.width / 2, b.y - 40, { steps: 4 });
    await expect(closer).toHaveAttribute("data-pose", "awake");
    for (let i = 0; i < 6; i++) {
      await page.mouse.move(b.x + b.width - 16, b.y + b.height / 2, { steps: 4 });
      await page.mouse.move(b.x + 16, b.y + b.height / 2, { steps: 4 });
    }
    await expect(closer).toHaveAttribute("data-pose", "petted");
    await page.mouse.move(b.x + b.width / 2, b.y - 30);
    await expect(page.locator("#book [data-close-wall]")).toHaveAttribute("data-unit", "pat", { timeout: 2000 });
    await expect(closer).toHaveAttribute("data-pose", "asleep", { timeout: 3000 });
  });

  test("close: the share link copies the page's address and says so", async ({ page, context }) => {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await open(page);
    await page.getByText("Send this page to your PM or your business partner").click();
    await expect(page.locator("#book [role='status']")).toHaveText("Link copied.");
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(URL);
  });

  test("close: the note is signed off by both founders, and the three links share one line", async ({ page }) => {
    await open(page);
    await expect(page.locator("#book-h ~ figure figcaption")).toHaveText("Omar Sadek and Mohammed Shoukry");
    const mids = await page.locator("#book [data-close-actions] + ul > li").evaluateAll((li) => li.map((n) => n.getBoundingClientRect()).map((r) => r.top + r.height / 2));
    expect(Math.max(...mids) - Math.min(...mids)).toBeLessThan(3);
  });
});

test.describe("phone 375 x 667", () => {
  test.use({ viewport: { width: 375, height: 667 }, hasTouch: true, isMobile: true });

  test("inside the phone budgets, no sideways scroll", async ({ page }) => {
    await open(page);
    let total = 0;
    for (const id of SECTIONS) {
      const h = await page.locator(`#${id}`).evaluate((n) => n.getBoundingClientRect().height);
      total += h;
      // Each section within 5% of its own budget; the three together inside their sum (PAGE.md 7).
      expect(h, `${id} height`).toBeLessThanOrEqual(BUDGET[id] * 1.05);
    }
    expect(total).toBeLessThanOrEqual(BUDGET["your-data"] + BUDGET.questions + BUDGET.book);
    const [sw, cw] = await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]);
    expect(sw).toBe(cw);
  });

  test("questions and the ledger fold: the first question open, a tap opens the next", async ({ page }) => {
    await open(page);
    const rows = page.locator("#questions details[data-fold]");
    await expect(rows.first()).toHaveAttribute("open", "");
    if ((await rows.count()) > 1) {
      await expect(rows.nth(1).locator("p")).toBeHidden();
      await rows.nth(1).locator("summary").tap();
      await expect(rows.nth(1).locator("p")).toBeVisible();
    }
    // The ledger's three promises are never folded.
    await expect(page.locator("#your-data dl dd").first()).toBeVisible();
  });

  test("close: a tap wakes the member tapped, and the others in turn", async ({ page }) => {
    await open(page);
    await page.locator("#book [data-band='close'][data-lay]").scrollIntoViewIfNeeded();
    const members = page.locator('#book [data-crew-stage="close"] > span[data-kind]');
    for (const p of await members.evaluateAll((m) => m.map((n) => n.getAttribute("data-pose")))) expect(p).toBe("asleep");
    const closer = members.nth(3);
    await closer.tap();
    await expect(closer).not.toHaveAttribute("data-pose", "asleep");
    await expect(closer).toHaveAttribute("data-pose", "awake");
    await expect(members.nth(0)).not.toHaveAttribute("data-pose", "asleep", { timeout: 3000 });
  });
});

test.describe("reduced motion", () => {
  test.use({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });

  test("today's unit is simply there", async ({ page }) => {
    await open(page);
    expect(await page.locator("#book [data-close-wall]").getAttribute("data-unit")).toBeNull();
  });
});
