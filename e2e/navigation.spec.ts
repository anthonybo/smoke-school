import { test, expect } from "@playwright/test";
import { gotoReady } from "./helpers";

// Moving between steps must never show a blank sheet. Each step is a static route (no URL params, so its
// prefetched App Shell is the whole page) and the lesson prefetches every step on arrival, including steps
// whose links are still below the fold. The old learn/[step] route left the step out of the prefetch and
// showed an empty placeholder until it arrived (seen on the phone project).
test("moving to the next step never shows a frame without a step heading", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  // A real network: on localhost the server answers in ~5ms, too fast for a placeholder to ever paint.
  const cdp = await page.context().newCDPSession(page);
  await cdp.send("Network.enable");
  await cdp.send("Network.emulateNetworkConditions", { offline: false, latency: 150, downloadThroughput: -1, uploadThroughput: -1 });
  await gotoReady(page, "/learn/wings");
  await page.waitForLoadState("networkidle");
  await page.evaluate(() => {
    const w = window as unknown as { blankFrames: number; watching: boolean };
    w.blankFrames = 0;
    w.watching = false;
    document.addEventListener("click", () => (w.watching = true), true);
    const tick = () => {
      const visibleH1 = [...document.querySelectorAll("h1")].some((h) => (h as HTMLElement).offsetParent !== null);
      if (w.watching && !visibleH1) w.blankFrames++;
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
  await page.getByRole("link", { name: /^Next: Ribs/ }).click();
  await expect(page.getByRole("heading", { level: 1, name: /Ribs/ })).toBeVisible();
  await page.waitForTimeout(200);
  expect(await page.evaluate(() => (window as unknown as { blankFrames: number }).blankFrames)).toBe(0);
});
