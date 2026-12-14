import { expect, test } from "@playwright/test";
import type { Page } from "@playwright/test";

import { animationsSettled } from "../helpers/animations";

// Pinch, double tap and swipe in the full-screen view, with real touch events (D-221).
test.use({
  viewport: { width: 390, height: 780 },
  hasTouch: true,
  isMobile: true,
});

const box = (page: Page) => page.locator("dialog[data-lightbox]");
const photo = (page: Page) => box(page).locator("img").first();
const zoomOf = (page: Page) =>
  photo(page).evaluate((el) => Number(el.style.getPropertyValue("--zoom")));

async function gesture(page: Page, frames: [number, number][][]) {
  const cdp = await page.context().newCDPSession(page);
  for (const [i, frame] of frames.entries()) {
    await cdp.send("Input.dispatchTouchEvent", {
      type: i === 0 ? "touchStart" : "touchMove",
      touchPoints: frame.map(([x, y], id) => ({ x, y, id })),
    });
  }
  await cdp.send("Input.dispatchTouchEvent", {
    type: "touchEnd",
    touchPoints: [],
  });
}

test.beforeEach(async ({ page }) => {
  await page.goto("/en/p/oxford-shirt", { waitUntil: "networkidle" });
  await page
    .getByRole("button", { name: /View full screen/ })
    .first()
    .tap();
  await expect(box(page)).toBeVisible();
  await animationsSettled(box(page));
});

test("one tap does nothing, a double tap zooms in and out", async ({
  page,
}) => {
  await gesture(page, [[[195, 400]]]);
  await page.waitForTimeout(400); // longer than the double-tap time
  expect(await zoomOf(page)).toBeLessThanOrEqual(1);
  for (const expected of [2.5, 1]) {
    await gesture(page, [[[195, 400]]]);
    await gesture(page, [[[197, 402]]]);
    await expect.poll(() => zoomOf(page)).toBe(expected);
    await page.waitForTimeout(400);
  }
});

test("pinch zooms, then one finger moves the photo instead of swiping", async ({
  page,
}) => {
  const spread = [60, 90, 120, 150, 180].map((half): [number, number][] => [
    [195, 400 - half],
    [195, 400 + half],
  ]);
  await gesture(page, spread);
  await expect.poll(() => zoomOf(page)).toBeCloseTo(3, 1);
  await gesture(
    page,
    [195, 150, 100, 50].map((x): [number, number][] => [[x, 400]]),
  );
  const x = await photo(page).evaluate((el) =>
    parseFloat(el.style.getPropertyValue("--zoom-x")),
  );
  expect(x).toBeLessThan(-100);
  await expect(box(page).getByText("1 of 2")).toBeVisible();
});

test("a swipe shows the next photo", async ({ page }) => {
  await gesture(
    page,
    [330, 280, 220, 160, 100, 40].map((x): [number, number][] => [[x, 400]]),
  );
  await expect(box(page).getByText("2 of 2")).toBeVisible();
});
