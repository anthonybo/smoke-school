import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { gotoReady } from "./helpers";

// Slicing: two questions, each answered the moment an option is picked. No separate button to press.
const saved = (page: Page) => page.evaluate(() => JSON.parse(localStorage.getItem("smoke-school:progress") ?? "null"));
const pick = (page: Page, label: string) => page.getByText(label, { exact: true }).click();
// An answer's explanation as shown under its question (the status region repeats it for screen readers).
const shown = (page: Page, text: RegExp) => page.locator("p").filter({ hasText: text });
const slicing = (page: Page) => page.getByRole("group", { name: /Slice each piece which way/ });

test("the second question waits for the first, and a wrong split explains itself", async ({ page }) => {
  await gotoReady(page, "/learn/slice");
  // Pip says what the grain is before anything is asked.
  await expect(page.getByText("The lines are the grain: the meat's fibres.", { exact: false })).toBeVisible();
  await expect(slicing(page).getByRole("radio").first()).toBeDisabled();
  await expect(page.getByText("Find the turn first.")).toBeVisible();

  await pick(page, "Line A");
  await expect(page.getByText("Not yet").first()).toBeVisible();
  await expect(shown(page, /At line A the lines lean the same way on both sides/)).toBeVisible();
  await expect(page.getByRole("status")).toContainText("Not yet. At line A");
  await expect(slicing(page).getByRole("radio").first()).toBeDisabled();

  await pick(page, "Line B");
  await expect(shown(page, /At line B the lines change angle/)).toBeVisible();
  await expect(slicing(page).getByRole("radio").first()).toBeEnabled();
  await expect(page.getByText("Find the turn first.")).toHaveCount(0);
});

test("slicing with the grain explains why not; across the grain finishes the step, with no button to press", async ({ page }) => {
  await gotoReady(page, "/learn/slice");
  await expect(page.getByRole("button", { name: /check my cut/i })).toHaveCount(0);
  await pick(page, "Line B");

  await pick(page, "With the grain");
  await expect(shown(page, /long, chewy fibres/)).toBeVisible();
  await expect(page.getByRole("region", { name: "Step done" })).toHaveCount(0);
  await expect(page.getByRole("img", { name: /sliced along their grain/ })).toBeVisible();
  expect((await saved(page))?.completed ?? []).not.toContain("slice");

  await pick(page, "Across the grain");
  await expect(shown(page, /leaves short fibres in every slice/)).toBeVisible();
  await expect(page.getByRole("img", { name: /sliced across their grain/ })).toBeVisible();
  await expect(page.getByRole("status")).toContainText("That's it. Cutting over the lines");
  await expect.poll(() => saved(page)).toMatchObject({ completed: expect.arrayContaining(["slice"]) });
  // The step says it is finished and offers the way on.
  const doneBlock = page.getByRole("region", { name: "Step done" });
  await expect(doneBlock).toContainText("Cut it in two where the grain turns");
  await doneBlock.getByRole("link", { name: "On to Check" }).click();
  await expect(page).toHaveTitle(/Step 6 of 6: Check/);
});

test("moving the split away clears the slicing answer that belonged to it", async ({ page }) => {
  await gotoReady(page, "/learn/slice");
  await pick(page, "Line B");
  await pick(page, "Across the grain");
  await pick(page, "Line C");
  await expect(slicing(page).getByRole("radio").first()).toBeDisabled();
  await expect(slicing(page).getByRole("radio", { checked: true })).toHaveCount(0);
  await expect(shown(page, /leaves short fibres/)).toHaveCount(0);
});

test("no axe violations with both answers explained, and no sideways scroll at 320px", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await gotoReady(page, "/learn/slice");
  await pick(page, "Line B");
  await pick(page, "With the grain");
  const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
  expect(results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(", ")}`)).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
});

// Pip is on the bubble here (there is no grill on this step) and cheers once for each right answer.
test("Pip cheers for a right answer and not for a wrong one", async ({ page }) => {
  await gotoReady(page, "/learn/slice");
  const pip = page.getByTestId("pip-avatar");
  await expect(pip).toBeVisible();
  await expect(pip).toHaveAttribute("data-cheer", "0");
  await pick(page, "Line A");
  await expect(pip).toHaveAttribute("data-cheer", "0");
  await pick(page, "Line B");
  await expect(pip).toHaveAttribute("data-cheer", "1");
  await pick(page, "With the grain");
  await expect(pip).toHaveAttribute("data-cheer", "1");
  await pick(page, "Across the grain");
  await expect(pip).toHaveAttribute("data-cheer", "2");
  // Hiding the guide hides him too.
  await page.getByRole("button", { name: "Hide guide" }).click();
  await expect(pip).toHaveCount(0);
});
