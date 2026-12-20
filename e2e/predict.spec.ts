import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { gotoReady } from "./helpers";

// Predict, observe, explain: the first Start on a cook step asks for one guess instead of cooking.
// Keyboard only, like tutorial.spec.ts: controls are focused and operated with Space/Enter.
test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
});

const TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

async function choose(page: Page, label: string) {
  const escaped = label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  await page.getByRole("radio", { name: new RegExp(`^${escaped}`) }).focus();
  await page.keyboard.press("Space");
}

async function press(page: Page, name: string | RegExp) {
  await page.getByRole("button", { name, exact: typeof name === "string" }).focus();
  await page.keyboard.press("Enter");
}

const guessGroup = (page: Page, legend: RegExp) => page.getByRole("group", { name: legend });
const resultCard = (page: Page) => page.getByRole("region").filter({ has: page.getByTestId("result-heading") });

test("the first Start asks for a guess and does not start the cook", async ({ page }) => {
  await gotoReady(page, "/learn/ribs");
  await choose(page, "Foil");
  await press(page, /start the cook/i);

  const guess = guessGroup(page, /When will Pip read 200°F\?/);
  await expect(guess).toBeVisible();
  await expect(guess.getByRole("radio")).toHaveCount(3);
  // Focus moved to the question the learner's own action brought up, and it was announced.
  await expect(guess.getByRole("radio").first()).toBeFocused();
  await expect(page.getByRole("status")).toContainText("One guess before it cooks. When will Pip read 200°F?");
  // The plan is folded to one line, and nothing is cooking or cooked.
  await expect(page.getByText("Foil, pit at 250°F")).toBeVisible();
  await expect(page.getByRole("group", { name: "Wrap at the stall" })).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Pick a guess above" })).toBeVisible();
  await expect(page.getByRole("button", { name: /cooking/i })).toHaveCount(0);
  await expect(page.getByTestId("result-heading")).toHaveCount(0);
  await expect(page.getByRole("status")).not.toContainText("Cook started");
});

test("Cook it without a guess nudges instead of cooking", async ({ page }) => {
  await gotoReady(page, "/learn/ribs");
  await choose(page, "Foil");
  await press(page, /start the cook/i);
  // Until a guess is picked the button says what is missing, and there is no "Cook it" to press.
  await expect(page.getByRole("button", { name: "Cook it", exact: true })).toHaveCount(0);
  await press(page, "Pick a guess above");
  await expect(page.getByRole("status")).toContainText("Pick a guess first");
  await expect(page.getByText("Pick a guess first.").first()).toBeVisible();
  await expect(page.getByTestId("result-heading")).toHaveCount(0);
  // Pressing it takes focus to the first option.
  await expect(guessGroup(page, /When will Pip read/).getByRole("radio").first()).toBeFocused();
  // Picking a guess turns it into the go button.
  await page.keyboard.press("Space");
  await expect(page.getByRole("button", { name: "Cook it", exact: true })).toBeVisible();
  await expect(page.getByRole("button", { name: "Pick a guess above" })).toHaveCount(0);
});

test("with a guess the cook runs and the result leads with the guess", async ({ page }) => {
  await gotoReady(page, "/learn/ribs");
  await choose(page, "Foil");
  await press(page, /start the cook/i);
  // The longest of the three times: this foil cook finishes sooner.
  await guessGroup(page, /When will Pip read/).getByRole("radio").last().focus();
  await page.keyboard.press("Space");
  await press(page, "Cook it");

  await expect(page.getByRole("heading", { name: "Pushed through" })).toBeVisible();
  const card = resultCard(page);
  // The figures lead, the outcome first.
  await expect(card.getByTestId("result-stats").locator("dt")).toHaveText(["To 200°F", "In the stall", "Bark"]);
  // The guess against what happened, as two labelled figures and the cause.
  const guessed = card.getByTestId("result-guess");
  await expect(guessed.locator("dt")).toHaveText(["You guessed", "It took"]);
  await expect(guessed.locator("dd")).toHaveText([/^\d h( \d+ min)?$/, /^\d h \d+ min$/]);
  await expect(guessed).toContainText(/Wrapped part-way through the stall, the ribs spent \d+ min in it, not \d h \d+ min\./);
  // Which way is best: the three wraps, the method's pick marked, uncooked ones saying so.
  const rows = card.getByTestId("result-options").getByRole("listitem");
  await expect(rows).toHaveCount(3);
  await expect(rows.nth(0)).toContainText(/Foil.*The method's pick.*This cook.*\d h \d+ min, softer bark/);
  await expect(rows.nth(1)).toContainText(/Paper.*Not cooked yet/);
  await expect(rows.nth(2)).toContainText(/No wrap.*Not cooked yet/);
  await expect(card.locator("dl").last().locator("dt")).toHaveText(["Why", "Try next"]);
  // The announced result carries the guess too.
  await expect(page.getByRole("status")).toContainText(/Cook finished: Pushed through\. Your guess: You guessed/);
  // The chart's marker has a text equivalent (the chart itself is hidden from assistive tech).
  await expect(page.getByText(/^Your guess, flagged on the time axis: \d h/)).toBeAttached();
  // Back on the plan, ready to retry.
  await expect(page.getByRole("button", { name: /cook it again/i })).toBeFocused();
  await expect(page.getByRole("group", { name: "Wrap at the stall" })).toBeVisible();
});

test("a second cook does not ask again and still shows the first guess", async ({ page }) => {
  await gotoReady(page, "/learn/ribs");
  await choose(page, "Foil");
  await press(page, /start the cook/i);
  await guessGroup(page, /When will Pip read/).getByRole("radio").first().focus();
  await page.keyboard.press("Space");
  await press(page, "Cook it");
  await expect(page.getByRole("heading", { name: "Pushed through" })).toBeVisible();

  // Same decision again: one press cooks.
  await press(page, /cook it again/i);
  await expect(page.getByRole("status")).toContainText("Cook finished");
  await expect(guessGroup(page, /When will Pip read/)).toHaveCount(0);

  // A new decision re-arms the step; Start cooks straight away, measured against the first guess.
  await choose(page, "No wrap");
  await expect(page.getByTestId("result-heading")).toHaveCount(0);
  await press(page, /start the cook/i);
  await expect(page.getByRole("heading", { name: "Slow but barky" })).toBeVisible();
  await expect(guessGroup(page, /When will Pip read/)).toHaveCount(0);
  const later = resultCard(page);
  await expect(later.getByTestId("result-guess").locator("dt")).toHaveText(["First guess (foil, 250°F)", "This cook took"]);
  // Foil was cooked earlier, so its row now shows its result beside this cook's.
  const rows = later.getByTestId("result-options").getByRole("listitem");
  await expect(rows.nth(0)).toContainText(/Foil.*\d h \d+ min, softer bark/);
  await expect(rows.nth(2)).toContainText(/No wrap.*This cook.*\d h \d+ min, the best bark/);
});

test("Change returns to the plan, and a new decision drops the guess made for the old one", async ({ page }) => {
  await gotoReady(page, "/learn/ribs");
  await choose(page, "Foil");
  await press(page, /start the cook/i);
  const guess = guessGroup(page, /When will Pip read/);
  await guess.getByRole("radio").nth(1).focus();
  await page.keyboard.press("Space");
  await press(page, "Change the plan");

  await expect(guess).toHaveCount(0);
  await expect(page.getByRole("button", { name: /start the cook/i })).toBeVisible();
  // Focus lands on the decision that came back, not on <body>.
  await expect(page.getByRole("radio", { name: /^Foil/ })).toBeFocused();
  await expect(page.getByTestId("result-heading")).toHaveCount(0);

  // Same plan: the guess is kept.
  await press(page, /start the cook/i);
  await expect(guess.getByRole("radio").nth(1)).toBeChecked();

  // A different wrap: the question is asked afresh.
  await press(page, "Change the plan");
  await choose(page, "No wrap");
  await press(page, /start the cook/i);
  await expect(guess.getByRole("radio", { checked: true })).toHaveCount(0);
});

test("each cook asks its own question once", async ({ page }) => {
  await gotoReady(page, "/learn/wings");
  await press(page, /start the cook/i);
  const wings = guessGroup(page, /Which plan gives crisp skin\?/);
  await expect(wings.getByRole("radio")).toHaveCount(3);
  await choose(page, "Both the same");
  await press(page, "Cook it");
  await expect(page.getByRole("heading", { name: "Rubbery skin" })).toBeVisible();
  await expect(resultCard(page).getByTestId("result-guess").locator("dd")).toHaveText(["Both plans", "Rubbery skin"]);
  // The other plan settles it: same internal temperature, different skin.
  await choose(page, "Low, then hot");
  await press(page, /start the cook/i);
  await expect(page.getByRole("heading", { name: "Crisp skin" })).toBeVisible();
  await expect(resultCard(page).getByTestId("result-guess").locator("dt").last()).toHaveText("Crisp skin came from");
  await expect(resultCard(page).getByTestId("result-guess").locator("dd")).toHaveText(["Both plans", "Low, then hot"]);

  await gotoReady(page, "/learn/tri-tip");
  await choose(page, "112°F");
  await press(page, /start the cook/i);
  const triTip = guessGroup(page, /After the sear and rest, it ends/);
  await expect(triTip.getByRole("radio")).toHaveCount(3);
  await choose(page, "The same");
  await press(page, "Cook it");
  await expect(page.getByRole("heading", { name: "Medium-rare" })).toBeVisible();
  await expect(resultCard(page).getByTestId("result-guess").locator("dd")).toHaveText(["112°F", "132°F"]);
  await expect(resultCard(page).getByTestId("result-options").getByRole("listitem").nth(1)).toContainText(/112°F.*The method's pick.*This cook.*132°F, medium-rare/);
});

test("finished cooks are recorded for the last step", async ({ page }) => {
  const saved = () => page.evaluate(() => JSON.parse(localStorage.getItem("smoke-school:progress") ?? "null"));
  await gotoReady(page, "/learn/ribs");
  await choose(page, "275 degrees");
  await choose(page, "Paper");
  await press(page, /start the cook/i);
  await guessGroup(page, /When will Pip read/).getByRole("radio").first().focus();
  await page.keyboard.press("Space");
  await press(page, "Cook it");
  await expect(page.getByRole("status")).toContainText("Cook finished");
  await expect.poll(saved).toMatchObject({ notes: { ribs: { pitF: 275, wrap: "paper" } } });

  // Wings: both plans, with the most recent last (the last step draws the last one).
  await gotoReady(page, "/learn/wings");
  await press(page, /start the cook/i);
  await guessGroup(page, /Which plan gives crisp skin/).getByRole("radio").first().focus();
  await page.keyboard.press("Space");
  await press(page, "Cook it");
  await expect(page.getByRole("heading", { name: "Rubbery skin" })).toBeVisible();
  await choose(page, "Low, then hot");
  await press(page, /start the cook/i);
  await expect(page.getByRole("heading", { name: "Crisp skin" })).toBeVisible();
  await expect.poll(saved).toMatchObject({ notes: { wings: ["low", "low-then-hot"] } });
  // Both cooked: the result no longer says to try the other plan.
  await expect(resultCard(page)).toContainText("You have cooked both plans");
  await choose(page, "Low the whole way");
  await press(page, /start the cook/i);
  await expect(page.getByRole("heading", { name: "Rubbery skin" })).toBeVisible();
  await expect.poll(saved).toMatchObject({ notes: { wings: ["low-then-hot", "low"] } });

  await gotoReady(page, "/learn/tri-tip");
  await choose(page, "125°F");
  await press(page, /start the cook/i);
  await guessGroup(page, /After the sear and rest/).getByRole("radio").first().focus();
  await page.keyboard.press("Space");
  await press(page, "Cook it");
  await expect(page.getByRole("status")).toContainText("Cook finished");
  await expect.poll(saved).toMatchObject({ notes: { triTip: 125, ribs: { pitF: 275, wrap: "paper" } } });
});

test("no axe violations in the guess stage, or on a result that leads with the guess", async ({ page }) => {
  // Six axe scans across three steps: slow on a busy machine.
  test.slow();
  const scan = async () => {
    const results = await new AxeBuilder({ page }).withTags(TAGS).analyze();
    expect(results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(", ")}`)).toEqual([]);
  };
  await gotoReady(page, "/learn/wings");
  await press(page, /start the cook/i);
  await expect(guessGroup(page, /Which plan gives crisp skin/)).toBeVisible();
  await scan();

  await gotoReady(page, "/learn/ribs");
  await choose(page, "Foil");
  await press(page, /start the cook/i);
  await guessGroup(page, /When will Pip read/).getByRole("radio").first().focus();
  await page.keyboard.press("Space");
  await scan();
  await press(page, "Cook it");
  await expect(page.getByRole("heading", { name: "Pushed through" })).toBeVisible();
  await scan();

  await gotoReady(page, "/learn/tri-tip");
  await choose(page, "112°F");
  await press(page, /start the cook/i);
  await expect(guessGroup(page, /After the sear and rest/)).toBeVisible();
  await scan();
});

// When a cook ends the page scrolls down to the result, which takes the grill (and the Pip on it) off
// screen. So Pip is in the result card too, and that is where he cheers.
test("Pip is on screen in the result card: cheering for a good cook, not for a poor one", async ({ page }) => {
  await gotoReady(page, "/learn/wings");
  await press(page, /start the cook/i);
  await guessGroup(page, /Which plan gives crisp skin/).getByRole("radio").first().focus();
  await page.keyboard.press("Space");
  await press(page, "Cook it");
  await expect(page.getByRole("heading", { name: "Rubbery skin" })).toBeVisible();
  const pip = resultCard(page).getByTestId("pip-avatar");
  await expect(pip).toBeInViewport();
  await expect(pip).toHaveAttribute("data-cheer", "0");

  await choose(page, "Low, then hot");
  await press(page, /start the cook/i);
  await expect(page.getByRole("heading", { name: "Crisp skin" })).toBeVisible();
  await expect(pip).toBeInViewport();
  await expect(pip).toHaveAttribute("data-cheer", "1");

  // Hiding the guide hides him here as well.
  await page.getByRole("button", { name: "Hide guide" }).click();
  await expect(resultCard(page).getByTestId("pip-avatar")).toHaveCount(0);
});

// With motion on, the page scrolls smoothly to the result. The cheer must wait for that to finish:
// started with the scroll, most of it played while the card was still sliding into view.
test("Pip's cheer starts only after the page has stopped scrolling to the result", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await gotoReady(page, "/learn/tri-tip");
  await choose(page, "112°F");
  await press(page, /start the cook/i);
  await guessGroup(page, /After the sear and rest/).getByRole("radio").last().focus();
  await page.keyboard.press("Space");
  // Note where the page is scrolled to at the instant the cheer starts.
  await page.evaluate(() => {
    const w = window as unknown as { cheerScrollY?: number };
    new MutationObserver(() => {
      if (w.cheerScrollY === undefined && document.querySelector('[data-testid="pip-avatar"][data-cheer="1"]')) w.cheerScrollY = window.scrollY;
    }).observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ["data-cheer"] });
  });
  await press(page, "Cook it");

  const pip = resultCard(page).getByTestId("pip-avatar");
  await expect(pip).toHaveAttribute("data-cheer", "1", { timeout: 15_000 });
  await expect(pip).toBeInViewport({ ratio: 1 });
  // Let any scrolling finish, then compare: the page must already have been at rest when he started.
  await page.waitForTimeout(900);
  const { atCheer, atRest } = await page.evaluate(() => ({
    atCheer: (window as unknown as { cheerScrollY?: number }).cheerScrollY,
    atRest: window.scrollY,
  }));
  expect(atRest).toBeGreaterThan(0);
  expect(Math.abs((atCheer ?? -1) - atRest)).toBeLessThanOrEqual(1);
});
