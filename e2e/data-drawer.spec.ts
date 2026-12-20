import { test, expect } from "@playwright/test";
import { gotoReady, guessAndCook } from "./helpers";

// The cook's numbers open in a drawer: a modal dialog, so the page behind is inert.
test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await gotoReady(page, "/learn/ribs");
  await page.getByRole("radio", { name: /^Foil/ }).check({ force: true });
  await page.getByRole("button", { name: /start the cook/i }).click();
  await guessAndCook(page);
  await expect(page.getByRole("heading", { name: "Pushed through" })).toBeVisible();
});

test("Show the numbers opens a named dialog; Escape closes it and focus returns to the button", async ({ page }) => {
  const open = page.getByRole("button", { name: "Show the numbers" });
  await open.focus();
  await page.keyboard.press("Enter");
  const drawer = page.getByRole("dialog", { name: "The numbers" });
  await expect(drawer).toBeVisible();
  await expect(drawer.getByRole("table")).toBeVisible();
  // Modal (opened with showModal), so the page behind is inert: Tab moves through the drawer and the
  // browser's own controls (focus then reads as <body>), never onto anything in the page behind.
  expect(await drawer.evaluate((d) => d.matches(":modal"))).toBe(true);
  for (let i = 0; i < 5; i++) {
    await page.keyboard.press("Tab");
    const where = await page.evaluate(() => {
      const el = document.activeElement;
      return !el || el === document.body ? "browser" : el.closest("dialog") ? "drawer" : "page";
    });
    expect(where).not.toBe("page");
  }
  await page.keyboard.press("Escape");
  await expect(drawer).toBeHidden();
  await expect(open).toBeFocused();
});

test("the Close button closes it, and each event is listed once", async ({ page }) => {
  await page.getByRole("button", { name: "Show the numbers" }).click();
  const drawer = page.getByRole("dialog", { name: "The numbers" });
  for (const event of ["Stall starts", "Wrapped", "Unwrapped", "Pulled"]) {
    await expect(drawer.getByRole("cell", { name: new RegExp(`(^|, )${event}(,|$)`) })).toHaveCount(1);
  }
  // The last row is the pull.
  await expect(drawer.getByRole("row").last()).toContainText("Pulled");
  await drawer.getByRole("button", { name: "Close" }).click();
  await expect(drawer).toBeHidden();
});

test("the drawer fits a 320px screen without sideways scrolling", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.getByRole("button", { name: "Show the numbers" }).click();
  const drawer = page.getByRole("dialog", { name: "The numbers" });
  await expect(drawer).toBeVisible();
  const box = await drawer.boundingBox();
  expect(box!.x).toBeGreaterThanOrEqual(0);
  expect(box!.x + box!.width).toBeLessThanOrEqual(320);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
});
