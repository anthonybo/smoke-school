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
