import { test, expect, type Page } from "@playwright/test";
import { CHECK_ANSWERS, gotoReady, guessAndCook } from "./helpers";

// Keyboard only: controls are reached with focus() and operated with Space/Enter, never clicked.
test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
});

async function next(page: Page, to: string) {
  await page.getByRole("link", { name: new RegExp(`^Next: ${to}`) }).focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("heading", { level: 1 })).toBeFocused();
  await expect(page).toHaveTitle(new RegExp(`: ${to} · Smoke School`));
}

async function choose(page: Page, label: string) {
  // Names start with the visible caption (WCAG 2.5.3); some tiles add a hint after it.
  const escaped = label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  await page.getByRole("radio", { name: new RegExp(`^${escaped}`) }).focus();
  await page.keyboard.press("Space");
}

async function startCook(page: Page) {
  await page.getByRole("button", { name: /start the cook/i }).focus();
  await page.keyboard.press("Enter");
  await guessAndCook(page);
  await expect(page.getByRole("status")).toContainText("Cook finished");
}

test("walks all six steps by keyboard and gets feedback on each interaction", async ({ page }) => {
  await gotoReady(page, "/learn/basics");
  await expect(page).toHaveTitle(/Step 1 of 6: Basics/);
  await choose(page, "Half an hour");
  // The four words are tabs: arrow keys move through them, and the first is open on arrival.
  await page.getByRole("tab", { name: /^Pit temperature/ }).focus();
  for (let i = 0; i < 3; i++) await page.keyboard.press("ArrowRight");
  await expect(page.getByText("4 of 4 read")).toBeVisible();

  await next(page, "Wings");
  await choose(page, "Low, then hot");
  await startCook(page);
  await expect(page.getByRole("heading", { name: "Crisp skin" })).toBeVisible();

  await next(page, "Ribs");
  await choose(page, "Foil");
  await startCook(page);
  await expect(page.getByRole("heading", { name: "Pushed through" })).toBeVisible();

  await next(page, "Tri-tip");
  await choose(page, "112°F");
  await startCook(page);
  await expect(page.getByRole("heading", { name: "Medium-rare" })).toBeVisible();

  await next(page, "Slice");
  await choose(page, "Line B");
  await choose(page, "Across the grain");
  await page.getByRole("button", { name: /check my cut/i }).focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("status")).toContainText("Split where the grain turns");

  await next(page, "Check");
  for (const answer of CHECK_ANSWERS) await choose(page, answer);
  await expect(page.getByRole("heading", { name: /cook to temperature, not time/i })).toBeVisible();

  // Every finished step keeps its mark on the tabs.
  for (const step of ["Basics", "Wings", "Ribs", "Tri-tip", "Slice"]) {
    await expect(page.getByRole("link", { name: `${step} (done)` })).toBeVisible();
  }
  await expect(page.getByRole("link", { name: /^6 of 6 Check$/ })).toHaveAttribute("aria-current", "step");
});

test("browser Back returns to the previous step and keeps progress", async ({ page }) => {
  await gotoReady(page, "/learn/ribs");
  await choose(page, "No wrap");
  await startCook(page);
  await next(page, "Tri-tip");
  await page.goBack();
  await expect(page).toHaveTitle(/Step 3 of 6: Ribs/);
  await expect(page.getByRole("link", { name: /^3 of 6 Ribs$/ })).toHaveAttribute("aria-current", "step");
  await page.goForward();
  await expect(page.getByRole("link", { name: "Ribs (done)" })).toBeVisible();
});

test("says what is missing instead of offering a Start that does nothing", async ({ page }) => {
  // Ribs: no wrap picked yet, so there is no "Start the cook" to press.
  await gotoReady(page, "/learn/ribs");
  await expect(page.getByRole("button", { name: /start the cook/i })).toHaveCount(0);
  const waiting = page.getByRole("button", { name: "Pick a wrap above" });
  await waiting.focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("status")).toContainText("Pick a wrap first");
  // Pressing it takes focus to the first wrap, and picking one brings the real button.
  await expect(page.getByRole("radio", { name: /^Foil/ })).toBeFocused();
  await page.keyboard.press("Space");
  await expect(page.getByRole("button", { name: /start the cook/i })).toBeVisible();
  await expect(waiting).toHaveCount(0);

  // Tri-tip: the same, for the pull temperature.
  await gotoReady(page, "/learn/tri-tip");
  await expect(page.getByRole("button", { name: /start the cook/i })).toHaveCount(0);
  await page.getByRole("button", { name: "Pick a temperature above" }).click();
  await expect(page.getByRole("status")).toContainText("Pick a pull temperature first");
  await choose(page, "112°F");
  await expect(page.getByRole("button", { name: /start the cook/i })).toBeVisible();

  // Wings has a plan picked from the start, so Start is ready.
  await gotoReady(page, "/learn/wings");
  await expect(page.getByRole("button", { name: /start the cook/i })).toBeVisible();
});

// Each step is its own static route, so an unknown one is a plain 404 (the old learn/[step] route
// streamed a 200 with a noindex tag). The noindex tag is still there.
test("an unknown step shows the not-found page, marked noindex", async ({ page }) => {
  const res = await gotoReady(page, "/learn/brisket");
  expect(res?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Not on the menu" })).toBeVisible();
  await expect(page.locator('meta[name="robots"]').first()).toHaveAttribute("content", /noindex/);
  await expect(page).toHaveTitle(/^Page not found/);
});

test("Tab moves through the step row in visual order: Back, the six tabs, Next", async ({ page }) => {
  await gotoReady(page, "/learn/ribs");
  await page.getByRole("link", { name: /^Back to Wings/ }).focus();
  const names: string[] = [];
  for (let i = 0; i < 7; i++) {
    await page.keyboard.press("Tab");
    names.push(await page.evaluate(() => document.activeElement?.textContent?.replace(/\s+/g, " ").trim() ?? ""));
  }
  ["Basics", "Wings", "Ribs", "Tri-tip", "Slice", "Check"].forEach((step, i) => expect(names[i]).toContain(step));
  expect(names[6]).toMatch(/Tri-tip/);
  await expect(page.getByRole("link", { name: /^Next: Tri-tip/ })).toBeFocused();
});

test("an animated cook keeps keyboard focus on the Start button and announces the result", async ({ page }) => {
  // The default path: real playback, not the reduced-motion jump the other tests use.
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await gotoReady(page, "/learn/ribs");
  await choose(page, "Foil");
  const start = page.getByRole("button", { name: /start the cook/i });
  await start.focus();
  await page.keyboard.press("Enter");
  await guessAndCook(page);
  await expect(page.getByRole("button", { name: /cooking/i })).toHaveAttribute("aria-disabled", "true");
  // Regression: a native `disabled` here dropped focus to <body> for the whole cook.
  await expect(page.getByRole("button", { name: /cooking/i })).toBeFocused();
  await expect(page.getByRole("status")).toContainText("Cook finished", { timeout: 10_000 });
  await expect(page.getByRole("button", { name: /cook it again/i })).toBeFocused();
});

test("Start over clears progress: nothing to resume, steps start fresh", async ({ page }) => {
  await gotoReady(page, "/learn/check");
  for (const answer of CHECK_ANSWERS) await choose(page, answer);
  await page.getByRole("button", { name: "Start over" }).click();
  await expect(page).toHaveURL(/\/learn\/basics$/);
  await gotoReady(page, "/");
  await expect(page.getByRole("link", { name: /Continue at/ })).toHaveCount(0);
});

test("there is exactly one skip-link target after moving between steps", async ({ page }) => {
  await gotoReady(page, "/learn/basics");
  await next(page, "Wings");
  await next(page, "Ribs");
  // Next keeps earlier steps mounted but hidden; the skip link must not have duplicates to land on.
  expect(await page.locator("#main").count()).toBe(1);
});

test("changing the decision after a cook clears the old result (it would give the wrong why)", async ({ page }) => {
  await gotoReady(page, "/learn/ribs");
  await choose(page, "Foil");
  await startCook(page);
  await expect(page.getByRole("heading", { name: "Pushed through" })).toBeVisible();
  await choose(page, "No wrap");
  await expect(page.getByRole("heading", { name: "Pushed through" })).toHaveCount(0);
  await expect(page.getByRole("button", { name: /start the cook/i })).toBeVisible();
});

// On a short laptop screen the grill tucks up beside the header. It once tucked far enough that the
// instruction strip covered Pip's face.
test("on a short laptop screen the instruction strip does not cover Pip", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  for (const step of ["wings", "ribs", "tri-tip"]) {
    await gotoReady(page, `/learn/${step}`);
    const overlap = await page.evaluate(() => {
      const pip = document.querySelector('[data-testid="pip"]')!.getBoundingClientRect();
      const strip = document.querySelector("header p")!.getBoundingClientRect();
      const across = pip.left < strip.right && strip.left < pip.right;
      return across ? Math.max(0, Math.min(pip.bottom, strip.bottom) - Math.max(pip.top, strip.top)) : 0;
    });
    expect(overlap, step).toBe(0);
  }
});
