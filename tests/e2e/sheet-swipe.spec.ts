import { expect, test } from "@playwright/test";
import type { Page } from "@playwright/test";
import { animationsSettled } from "../helpers/animations";

// D-207: swipe-to-close on the mobile bottom sheet, with real touch events (CDP touch emulation).
test.use({
  viewport: { width: 360, height: 760 },
  hasTouch: true,
  isMobile: true,
});

const sheet = (page: Page) => page.locator('dialog[data-side="auto"][open]');

async function drag(
  page: Page,
  x: number,
  from: number,
  to: number,
  steps: number,
  pause: number,
) {
  const cdp = await page.context().newCDPSession(page);
  const touch = (type: "touchStart" | "touchMove" | "touchEnd", y: number) =>
    cdp.send("Input.dispatchTouchEvent", {
      type,
      touchPoints: type === "touchEnd" ? [] : [{ x, y }],
    });
  await touch("touchStart", from);
  for (let i = 1; i <= steps; i += 1) {
    await touch("touchMove", from + ((to - from) * i) / steps);
    await page.waitForTimeout(pause);
  }
  await touch("touchEnd", to);
}

async function open(page: Page, long = false) {
  await page.goto("/en/dev/ui", { waitUntil: "networkidle" });
  const name = long ? /\(auto, long\)/ : /\(auto\)$/;
  await page.getByRole("button", { name }).first().click();
  await expect(sheet(page)).toBeVisible();
  await animationsSettled(sheet(page));
  return (await sheet(page).boundingBox())!;
}

test("dragging the handle past 30% closes the sheet", async ({ page }) => {
  const box = await open(page);
  await drag(page, 180, box.y + 8, box.y + 8 + box.height * 0.6, 12, 30);
  await expect(
    page.locator('dialog[data-side="auto"]').first(),
  ).not.toHaveAttribute("open", "");
});

test("a short slow drag springs back", async ({ page }) => {
  const box = await open(page);
  const rectY = () =>
    sheet(page).evaluate((el) => el.getBoundingClientRect().y);
  const start = await rectY();
  await drag(page, 180, box.y + 8, box.y + 8 + box.height * 0.15, 10, 40);
  await expect(sheet(page)).toBeVisible();
  await expect.poll(rectY).toBeCloseTo(start, 0);
});

// 64 px stays under 30% of the sheet (about 70 px here), so only the speed can close it.
test("a fast flick closes it", async ({ page }) => {
  const box = await open(page);
  await drag(page, 180, box.y + 8, box.y + 8 + 64, 2, 0);
  await expect(
    page.locator('dialog[data-side="auto"]').first(),
  ).not.toHaveAttribute("open", "");
});

test("content scrolled down scrolls instead of closing", async ({ page }) => {
  const box = await open(page, true);
  const body = sheet(page).locator("[data-sheet-body]");
  await body.evaluate((el) => el.scrollTo(0, 300));
  await drag(
    page,
    180,
    box.y + box.height * 0.5,
    box.y + box.height * 0.9,
    10,
    30,
  );
  await expect(sheet(page)).toBeVisible();
  expect(await body.evaluate((el) => el.scrollTop)).toBeLessThan(300);
});

test("reduced motion: still closes by swipe; spring is instant", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const box = await open(page);
  expect(
    await sheet(page).evaluate((el) => getComputedStyle(el).transitionDuration),
  ).toBe("0s");
  await drag(page, 180, box.y + 8, box.y + 8 + box.height * 0.6, 12, 30);
  await expect(
    page.locator('dialog[data-side="auto"]').first(),
  ).not.toHaveAttribute("open", "");
});
