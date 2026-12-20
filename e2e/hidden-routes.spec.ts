import { test, expect, type Page } from "@playwright/test";
import { CHECK_ANSWERS, gotoReady, guessAndCook } from "./helpers";

// With Cache Components, Next hides a route you leave (React <Activity>) instead of unmounting it, and
// shows it again with its old state. These are the bugs that came from code assuming an unmount.
// Navigation here is client-side on purpose: a page.goto() would throw the hidden routes away.

const SAVED = "smoke-school:progress";
const saved = (page: Page) => page.evaluate((k) => JSON.parse(localStorage.getItem(k) ?? "null"), SAVED);

async function choose(page: Page, label: string) {
  await page.getByRole("radio", { name: new RegExp(`^${label}`) }).focus();
  await page.keyboard.press("Space");
}

test("leaving a step mid-cook doesn't leave it stuck on Cooking…", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await gotoReady(page, "/learn/ribs");
  await choose(page, "Foil");
  await page.getByRole("button", { name: /start the cook/i }).click();
  await guessAndCook(page);
  await expect(page.getByRole("button", { name: /cooking/i })).toBeVisible();
  await page.getByRole("link", { name: /^Next: Tri-tip/ }).click();
  await expect(page).toHaveTitle(/Tri-tip/);
  await page.goBack();
  await expect(page).toHaveTitle(/Ribs/);
  // The cook's result was already known; leaving finishes it instead of freezing it.
  await expect(page.getByRole("button", { name: /cook it again/i })).toBeVisible();
  await expect.poll(() => saved(page)).toMatchObject({ completed: ["ribs"] });
});

test("Start over on the home page isn't undone by the lesson Next kept in memory", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await gotoReady(page, "/learn/ribs");
  await choose(page, "Foil");
  await page.getByRole("button", { name: /start the cook/i }).click();
  await guessAndCook(page);
  await expect(page.getByRole("heading", { name: "Pushed through" })).toBeVisible();
  await page.getByRole("link", { name: "Smoke School" }).click();
  await page.getByRole("button", { name: "Start over" }).click();
  await page.getByRole("link", { name: /start the lesson/i }).click();
  await expect(page).toHaveTitle(/Basics/);
  await expect(page.getByRole("link", { name: "Ribs (done)" })).toHaveCount(0);
  await expect.poll(() => saved(page)).toMatchObject({ completed: [] });
  await page.getByRole("link", { name: /^3 Ribs$/ }).click();
  await expect(page).toHaveTitle(/Ribs/);
  await expect(page.getByRole("heading", { name: "Pushed through" })).toHaveCount(0);
});

test("the quiz's Start over also removes the home page's Continue offer", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await gotoReady(page, "/");
  await page.evaluate((k) => {
    localStorage.setItem(k, JSON.stringify({ version: 2, notes: {}, lastStep: "check", completed: ["basics"], updatedAt: "" }));
  }, SAVED);
  await gotoReady(page, "/");
  await page.getByRole("link", { name: "Continue at Check" }).click();
  for (const answer of CHECK_ANSWERS) await choose(page, answer);
  await page.getByRole("button", { name: "Start over" }).click();
  await expect(page).toHaveURL(/\/learn\/basics$/);
  await page.getByRole("link", { name: "Smoke School" }).click();
  await expect(page.getByRole("link", { name: /start the lesson/i })).toBeVisible();
  await expect(page.getByRole("link", { name: /Continue at/ })).toHaveCount(0);
});
