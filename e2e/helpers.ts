import type { Page } from "@playwright/test";

/**
 * Go to a page and wait until React has hydrated it. Clicks before hydration are lost (the native radio
 * checks, React state doesn't), which made tests race on slow machines. MotionProvider sets
 * <html data-motion> in an effect, so its presence means the client has taken over.
 */
export async function gotoReady(page: Page, path: string) {
  const res = await page.goto(path);
  await page.waitForSelector("html[data-motion]", { state: "attached" });
  return res;
}

/**
 * The first Start on a cook step asks for a guess instead of cooking, and moves focus to its first
 * option. Call this straight after pressing Start: it picks that option and presses "Cook it".
 */
export async function guessAndCook(page: Page) {
  await page.locator("fieldset input[type=radio]:focus").waitFor();
  await page.keyboard.press("Space");
  await page.getByRole("button", { name: "Cook it", exact: true }).focus();
  await page.keyboard.press("Enter");
}

/** One answer per question on the final step (the best option of each). */
export const CHECK_ANSWERS = [
  "Keep cooking and check again",
  "Pull it now, then sear",
  "Wrap it tight, or wait it out",
  "Raise the grill to 425°F",
];
