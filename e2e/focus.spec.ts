import { test, expect } from "@playwright/test";
import { gotoReady } from "./helpers";

test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
});

test("home Start over keeps focus on the page: it moves to Start the lesson", async ({ page }) => {
  await gotoReady(page, "/");
  await page.evaluate(() =>
    localStorage.setItem("smoke-school:progress", JSON.stringify({ version: 2, notes: {}, lastStep: "ribs", completed: [], updatedAt: "" })),
  );
  await gotoReady(page, "/");
  await page.getByRole("button", { name: "Start over" }).focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("link", { name: /start the lesson/i })).toBeFocused();
});

test("arriving at step 1 from the home page focuses its heading, not <body>", async ({ page }) => {
  await gotoReady(page, "/");
  await page.getByRole("link", { name: /start the lesson/i }).focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("heading", { level: 1 })).toBeFocused();
});

test("a fresh page load on a step leaves focus at the top of the document", async ({ page }) => {
  await gotoReady(page, "/learn/ribs");
  expect(await page.evaluate(() => document.activeElement?.tagName)).toBe("BODY");
});

test("a finished step's torn tab shows its focus ring (the tear used to clip it away)", async ({ page }) => {
  await gotoReady(page, "/");
  await page.evaluate(() =>
    localStorage.setItem("smoke-school:progress", JSON.stringify({ version: 2, notes: {}, lastStep: "wings", completed: ["basics"], updatedAt: "" })),
  );
  await gotoReady(page, "/learn/wings");
  const done = page.getByRole("link", { name: "Basics (done)" });
  await page.getByRole("link", { name: /^Back to Basics/ }).focus();
  await page.keyboard.press("Tab");
  await expect(done).toBeFocused();
  // The ring is drawn outside the link's box; the link itself must not be clipped.
  expect(await done.evaluate((el) => getComputedStyle(el).clipPath)).toBe("none");
  expect(await done.evaluate((el) => getComputedStyle(el).outlineStyle)).not.toBe("none");
});
