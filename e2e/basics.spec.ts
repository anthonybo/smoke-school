import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { gotoReady } from "./helpers";

const SAVED = "smoke-school:progress";
const saved = (page: Page) => page.evaluate((k) => JSON.parse(localStorage.getItem(k) ?? "null"), SAVED);
const guess = (page: Page, name: string) => page.getByRole("radio", { name });
const ACK = "Noted. Back to it later.";
// Pip's visible line (the same words also go through the status region).
const ack = (page: Page) => page.locator("p", { hasText: ACK });

test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
});

test("the opening guess is the first thing to do: first control in the step, and on screen without scrolling", async ({ page }) => {
  await gotoReady(page, "/learn/basics");
  // Focus the step heading (it is focusable for arrivals), then Tab: the next stop is the step's first control.
  await page.getByRole("heading", { level: 1 }).focus();
  await page.keyboard.press("Tab");
  await expect(guess(page, "A few minutes")).toBeFocused();
  // It comes before the grill picture and the four words in the page, at every width.
  const order = await page.evaluate(() => {
    const before = (a: Element | null, b: Element | null) => !!a && !!b && !!(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING);
    const radio = document.querySelector("main input[type=radio]");
    return { grill: before(radio, document.querySelector("main svg[role=img]")), words: before(radio, document.querySelector("main [role=tablist]")) };
  });
  expect(order).toEqual({ grill: true, words: true });
  // The radios themselves are visually hidden inside their paper tiles; the tiles are what must be on screen.
  for (const name of ["A few minutes", "Half an hour", "An hour or more"]) {
    await expect(page.locator("label", { hasText: name })).toBeInViewport({ ratio: 1 });
  }
});

test("a guess is stored, acknowledged without an answer, changeable, and still chosen after a reload", async ({ page }) => {
  await gotoReady(page, "/learn/basics");
  await expect(ack(page)).toHaveCount(0);
  await guess(page, "Half an hour").focus();
  await page.keyboard.press("Space");
  await expect(guess(page, "Half an hour")).toBeChecked();
  await expect(ack(page)).toBeVisible();
  await expect(page.getByRole("status")).toContainText(ACK);
  await expect.poll(() => saved(page)).toMatchObject({ notes: { opening: "half-hour" } });

  // Not graded and not answered here: no option is marked right or wrong, and no number is given away.
  const step = page.getByRole("main");
  await expect(step).not.toContainText(/correct|wrong|right answer|the answer is/i);
  await expect(step.getByText(/\d+\s*(min|minutes)\b/i)).toHaveCount(0);

  // Arrow keys move the choice, as in any radio group.
  await page.keyboard.press("ArrowRight");
  await expect(guess(page, "An hour or more")).toBeChecked();
  await expect.poll(() => saved(page)).toMatchObject({ notes: { opening: "hour-plus" } });

  await gotoReady(page, "/learn/basics");
  await expect(guess(page, "An hour or more")).toBeChecked();
  await expect(ack(page)).toBeVisible();
});

test("the step is done only after the guess and all four words, and nothing is locked before that", async ({ page }) => {
  await gotoReady(page, "/learn/basics");
  // Next is available from the start.
  await expect(page.getByRole("link", { name: /^Next: Wings/ })).toBeVisible();

  // The first word is open on arrival; the arrow keys open the other three.
  const pit = page.getByRole("tab", { name: /^Pit temperature/ });
  await expect(pit).toHaveAttribute("aria-selected", "true");
  await pit.focus();
  await expect(page.getByText("1 of 4 read.")).toBeVisible();
  for (const term of ["Internal temperature", "The stall", "Carryover"]) {
    await page.keyboard.press("ArrowRight");
    await expect(page.getByRole("tab", { name: new RegExp(`^${term}`) })).toBeFocused();
    await expect(page.getByRole("tabpanel")).toContainText(term, { ignoreCase: true });
  }
  await expect(page.getByText("4 of 4 read.")).toBeVisible();
  await expect(page.getByText("The guess is still open.")).toBeVisible();
  // All four words without the guess is not done.
  expect((await saved(page))?.completed ?? []).toEqual([]);

  await guess(page, "A few minutes").focus();
  await page.keyboard.press("Space");
  await expect(page.getByText("4 of 4 read.")).toBeVisible();
  await expect(page.getByRole("status")).toContainText("Basics done. Now we cook.");
  await expect.poll(() => saved(page)).toMatchObject({ completed: ["basics"], notes: { opening: "minutes" } });

  await page.getByRole("link", { name: /^Next: Wings/ }).focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("link", { name: "Basics (done)" })).toBeVisible();
});

// The first word is open on arrival, but on a small screen its card starts below the fold.
test("the open word counts as read only once its card has been on screen", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 600 });
  await gotoReady(page, "/learn/basics");
  await expect(page.getByText("0 of 4 read.")).toBeAttached();
  await page.getByRole("tabpanel").scrollIntoViewIfNeeded();
  await expect(page.getByText("1 of 4 read.")).toBeVisible();
});

test("the guess alone does not finish the step", async ({ page }) => {
  await gotoReady(page, "/learn/basics");
  await guess(page, "An hour or more").focus();
  await page.keyboard.press("Space");
  await page.getByRole("tabpanel").scrollIntoViewIfNeeded();
  await expect(page.getByText("1 of 4 read.")).toBeVisible();
  await page.getByRole("tab", { name: /^The stall/ }).click();
  await expect(page.getByText("2 of 4 read.")).toBeVisible();
  await expect.poll(() => saved(page)).toMatchObject({ notes: { opening: "hour-plus" }, completed: [] });
});

test("no page-wide sideways scroll at 320px, with a guess made and the longest word open", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await gotoReady(page, "/learn/basics");
  await guess(page, "An hour or more").check({ force: true });
  await page.getByRole("tab", { name: /^Carryover/ }).click();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
});

test("no axe violations with a guess made and a word open", async ({ page }) => {
  await gotoReady(page, "/learn/basics");
  await guess(page, "Half an hour").check({ force: true });
  await page.getByRole("tab", { name: /^The stall/ }).click();
  await expect(page.getByRole("tabpanel")).toContainText("A wrap pushes through.");
  const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
  expect(results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(", ")}`)).toEqual([]);
});

// The card once grew a line between words, the read count wrapped on the fourth, and Pip's lines wrapped
// on a phone; each pushed the grill and the step row around under the learner.
test("nothing below moves when a guess is made or a word is opened", async ({ page }) => {
  await gotoReady(page, "/learn/basics");
  const positions = () =>
    page.evaluate(() => {
      const top = (el: Element | null | undefined) => Math.round((el?.getBoundingClientRect().top ?? 0) + window.scrollY);
      return { tabs: top(document.querySelector("[role=tablist]")), stepRow: top([...document.querySelectorAll("nav")].at(-1)) };
    });
  const before = await positions();
  await guess(page, "Half an hour").check({ force: true });
  expect(await positions()).toEqual(before);
  for (const term of ["Internal temperature", "The stall", "Carryover", "Pit temperature"]) {
    await page.getByRole("tab", { name: new RegExp(`^${term}`) }).click();
    expect(await positions(), term).toEqual(before);
  }
});
