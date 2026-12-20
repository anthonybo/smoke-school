import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { gotoReady, guessAndCook } from "./helpers";

// WCAG 2.0/2.1/2.2 A and AA rules. Automated checks catch part of WCAG; see PRODUCT.md for the manual passes.
const TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];
const pages = ["/", "/learn/basics", "/learn/wings", "/learn/ribs", "/learn/tri-tip", "/learn/slice", "/learn/check"];

async function scan(page: Page) {
  const results = await new AxeBuilder({ page }).withTags(TAGS).analyze();
  expect(results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(", ")}`)).toEqual([]);
}

for (const path of pages) {
  test(`no axe violations on ${path}`, async ({ page }) => {
    await gotoReady(page, path);
    await scan(page);
  });
}

test("no axe violations after a cook finishes, with the data table open", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await gotoReady(page, "/learn/ribs");
  await page.getByText("Foil", { exact: true }).click();
  await page.getByRole("button", { name: /start the cook/i }).click();
  await guessAndCook(page);
  await expect(page.getByRole("heading", { name: "Pushed through" })).toBeVisible();
  await page.getByRole("button", { name: "Show the numbers" }).click();
  await scan(page);
});
