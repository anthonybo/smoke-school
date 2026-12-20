import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { gotoReady } from "./helpers";

const SAVED = "smoke-school:progress";
const TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

/** The option the method picks in each of the four questions, by the start of its label. */
const BEST = ["Keep cooking and check again", "Pull it now, then sear", "Wrap it tight, or wait it out", "Raise the grill to 425°F"];

test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
});

async function seed(page: Page, notes: Record<string, unknown>) {
  await page.addInitScript(
    ([key, n]) => {
      localStorage.setItem(key as string, JSON.stringify({ version: 2, lastStep: "check", completed: ["basics"], notes: n, updatedAt: "" }));
    },
    [SAVED, notes] as const,
  );
}

function option(page: Page, label: string) {
  const escaped = label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return page.getByRole("radio", { name: new RegExp(`^${escaped}`) });
}

async function answerAll(page: Page) {
  for (const label of BEST) await option(page, label).check();
  await expect(page.getByTestId("reveal")).toBeVisible();
}

test("answering shows that option's explanation, and changing the answer changes it", async ({ page }) => {
  await gotoReady(page, "/learn/check");
  const ribs = page.getByRole("group", { name: /^Question 1, Ribs/ });
  await expect(ribs.getByTestId("explain")).toHaveCount(0);

  await ribs.getByRole("radio", { name: /^Pull them\. Five hours is up/ }).check();
  await expect(ribs.getByTestId("explain")).toHaveCount(1);
  await expect(ribs.getByTestId("explain")).toContainText("What would happen");
  await expect(ribs.getByTestId("explain")).toContainText("The recipe's time is an estimate");
  await expect(page.getByRole("status")).toContainText("The recipe's time is an estimate");
  // Pip is in the card, beside the explanation, so he is on screen for every question. No cheer for this one.
  await expect(ribs.getByTestId("pip-avatar")).toBeInViewport();
  await expect(ribs.getByTestId("pip-avatar")).toHaveAttribute("data-cheer", "0");

  await ribs.getByRole("radio", { name: /^Keep cooking and check again/ }).check();
  await expect(ribs.getByTestId("explain")).toHaveCount(1);
  await expect(ribs.getByTestId("explain")).toContainText("This works");
  await expect(ribs.getByTestId("explain")).toContainText("The clock was only an estimate");
  await expect(ribs.getByTestId("explain")).not.toContainText("The recipe's time is an estimate");
  await expect(page.getByRole("status")).toContainText("The clock was only an estimate");
  // The method's choice: he cheers, right there.
  await expect(ribs.getByTestId("pip-avatar")).toBeInViewport();
  await expect(ribs.getByTestId("pip-avatar")).toHaveAttribute("data-cheer", "1");

  // And for the last question as well as the first.
  const wings = page.getByRole("group", { name: /^Question 4, Wings/ });
  await wings.getByRole("radio", { name: /^Raise the grill/ }).check();
  await expect(wings.getByTestId("pip-avatar")).toBeInViewport();
  await expect(wings.getByTestId("pip-avatar")).toHaveAttribute("data-cheer", "1");
});

test("one question is about a cut the lesson never cooked", async ({ page }) => {
  await gotoReady(page, "/learn/check");
  const shoulder = page.getByRole("group", { name: /pork shoulder/i });
  await shoulder.getByRole("radio", { name: /^Open the lid and spray/ }).check();
  await expect(shoulder.getByTestId("explain")).toContainText("The stall gets longer");
});

test("the reveal appears only after all four are answered", async ({ page }) => {
  await gotoReady(page, "/learn/check");
  await expect(page.getByTestId("answered")).toHaveText("0 of 4 answered");
  for (const [i, label] of BEST.entries()) {
    await expect(page.getByTestId("reveal")).toHaveCount(0);
    await expect(page.getByRole("heading", { name: /cook to temperature, not time/i })).toHaveCount(0);
    await option(page, label).check();
    await expect(page.getByTestId("answered")).toHaveText(`${i + 1} of 4 answered`);
  }
  await expect(page.getByTestId("reveal")).toBeVisible();
  await expect(page.getByRole("status")).toContainText("All four answered");

  // In order: the opening guess, the three cooks, the card.
  const headings = await page.getByTestId("reveal").getByRole("heading", { level: 2 }).allTextContents();
  expect(headings).toEqual(["Back to the opening question", "Three cooks, three clocks, one rule", "Cook to temperature, not time"]);
  await expect(page.getByRole("button", { name: "Print this card" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Cook the ribs again" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Start over" })).toBeVisible();
  // The step is recorded as finished (the current tab never reads "(done)", so check what was saved).
  await expect
    .poll(() => page.evaluate(() => JSON.parse(localStorage.getItem("smoke-school:progress") ?? "{}").completed ?? []))
    .toContain("check");
});

test("the opening guess is restated with the simulator's spread when it was saved", async ({ page }) => {
  await seed(page, { opening: "half-hour", ribs: { pitF: 250, wrap: "paper" } });
  await gotoReady(page, "/learn/check");
  await answerAll(page);
  await expect(page.getByTestId("guessed")).toHaveText("You guessed: about half an hour.");
  await expect(page.getByTestId("off")).toHaveText(/^Up to \d+ h( \d+ min)? off$/);
  // Each cook is measured against the recipe's 5 hours, in words.
  await expect(page.getByTestId("finish-fastest")).toContainText(/\d h \d+ min before the recipe said/);
  await expect(page.getByTestId("finish-slowest")).toContainText(/\d+ min after the recipe said/);
  await expect(page.getByTestId("finish-fastest")).toContainText("275°F, foil wrap");
  await expect(page.getByTestId("finish-slowest")).toContainText("225°F, no wrap");
  await expect(page.getByTestId("finish-own")).toContainText("Your cook: 250°F, butcher paper");
});

test("with no saved guess or ribs cook, the spread is shown without them", async ({ page }) => {
  await seed(page, {});
  await gotoReady(page, "/learn/check");
  await answerAll(page);
  await expect(page.getByTestId("off")).toBeVisible();
  await expect(page.getByTestId("guessed")).toHaveCount(0);
  await expect(page.getByTestId("finish-own")).toHaveCount(0);
  await expect(page.getByTestId("finish-fastest")).toBeVisible();
  await expect(page.getByTestId("finish-slowest")).toBeVisible();
});

test("the three cooks are the learner's own when saved", async ({ page }) => {
  await seed(page, { wings: ["low-then-hot", "low"], ribs: { pitF: 225, wrap: "none" }, triTip: 125 });
  await gotoReady(page, "/learn/check");
  await answerAll(page);
  for (const cut of ["wings", "ribs", "tri-tip"]) {
    await expect(page.getByTestId(`cook-${cut}`)).toContainText("Your cook");
    await expect(page.getByTestId(`cook-${cut}`)).not.toContainText("The lesson's plan");
  }
  await expect(page.getByTestId("cook-wings")).toContainText("250°F the whole way");
  await expect(page.getByTestId("cook-wings")).toContainText("175°F");
  await expect(page.getByTestId("cook-ribs")).toContainText("225°F, no wrap");
  await expect(page.getByTestId("cook-ribs")).toContainText("200°F");
  await expect(page.getByTestId("cook-tri-tip")).toContainText("125°F");
  await expect(page.getByTestId("cooks-rule")).toContainText("A temperature did");
});

test("skipped cooks are drawn as the lesson's plan and labelled so", async ({ page }) => {
  await seed(page, { ribs: { pitF: 275, wrap: "foil" } });
  await gotoReady(page, "/learn/check");
  await answerAll(page);
  await expect(page.getByTestId("cook-wings")).toContainText("The lesson's plan");
  await expect(page.getByTestId("cook-wings")).toContainText("250°F, then 425°F");
  await expect(page.getByTestId("cook-ribs")).toContainText("Your cook");
  await expect(page.getByTestId("cook-ribs")).toContainText("275°F, foil wrap");
  await expect(page.getByTestId("cook-tri-tip")).toContainText("The lesson's plan");
  await expect(page.getByTestId("cook-tri-tip")).toContainText("112°F");
});

test("the card lists pit, pull temperature and doneness for each cut", async ({ page }) => {
  await gotoReady(page, "/learn/check");
  await answerAll(page);
  const card = page.locator(".keep-card");
  for (const cut of ["Wings", "Ribs", "Tri-tip"]) await expect(card.getByRole("heading", { name: cut, exact: true })).toBeVisible();
  await expect(card).toContainText("175°F in the biggest piece");
  await expect(card).toContainText("The rack bends and cracks");
  await expect(card).toContainText("112°F, before the sear");
});

// Next keeps the step you leave in the DOM, hidden. The card's print rules must stop with it.
test("after leaving the last step by a link, other pages print normally", async ({ page }) => {
  await gotoReady(page, "/learn/check");
  await answerAll(page);
  await page.getByRole("link", { name: "Cook the ribs again" }).click();
  await expect(page).toHaveTitle(/Ribs/);
  await page.emulateMedia({ media: "print" });
  await expect(page.getByRole("heading", { level: 1, name: /ribs/i })).toBeVisible();
  await expect(page.getByRole("button", { name: "Pick a wrap above" })).toBeVisible();
});

test("printing shows only the card", async ({ page }) => {
  await gotoReady(page, "/learn/check");
  await answerAll(page);
  await page.emulateMedia({ media: "print" });
  await expect(page.locator(".keep-card")).toBeVisible();
  await expect(page.getByRole("button", { name: "Print this card" })).toBeHidden();
  await expect(page.getByRole("heading", { level: 1 })).toBeHidden();
  await expect(page.getByTestId("cooks-rule")).toBeHidden();
  await expect(page.locator(".keep-card")).toHaveCSS("background-color", "rgb(255, 255, 255)");
  await expect(page.locator(".keep-card")).toHaveCSS("color", "rgb(0, 0, 0)");
});

test("no axe violations with answers explained and the reveal open", async ({ page }) => {
  await seed(page, { opening: "minutes", wings: ["low"], ribs: { pitF: 250, wrap: "foil" } });
  await gotoReady(page, "/learn/check");
  await answerAll(page);
  const results = await new AxeBuilder({ page }).withTags(TAGS).analyze();
  expect(results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(", ")}`)).toEqual([]);
});

test("the reveal does not scroll sideways at 320px", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await gotoReady(page, "/learn/check");
  await answerAll(page);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
});
