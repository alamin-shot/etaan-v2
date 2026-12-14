import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import type { Page } from "@playwright/test";

import { animationsSettled } from "../helpers/animations";

// Full-screen product photos (D-221) with mouse and keyboard; touch is in lightbox-touch.spec.ts.
const box = (page: Page) => page.locator("dialog[data-lightbox]");
const photo = (page: Page, n: number) => box(page).locator("img").nth(n);
const opener = (page: Page, n: number) =>
  page.getByRole("button", { name: /View full screen/ }).nth(n);

test.beforeEach(async ({ page }) => {
  await page.goto("/en/p/oxford-shirt", { waitUntil: "networkidle" });
});

test("large photos load only when opened; Esc closes and returns focus", async ({
  page,
}) => {
  await expect(box(page)).toHaveCount(0);
  await opener(page, 1).click();
  await expect(box(page)).toBeVisible();
  await expect(box(page).getByText("2 of 2")).toBeVisible();
  await expect(photo(page, 1)).toBeInViewport();
  await animationsSettled(box(page));
  const axe = await new AxeBuilder({ page })
    .include("dialog[data-lightbox]")
    .analyze();
  expect(axe.violations).toEqual([]);
  await page.keyboard.press("Escape");
  await expect(box(page)).toBeHidden();
  await expect(opener(page, 1)).toBeFocused();
});

test("arrow keys and buttons move between photos", async ({ page }) => {
  await opener(page, 0).click();
  await expect(box(page).getByText("1 of 2")).toBeVisible();
  await page.keyboard.press("ArrowRight");
  await expect(box(page).getByText("2 of 2")).toBeVisible();
  await expect(photo(page, 1)).toBeInViewport({ ratio: 0.9 });
  await box(page).getByRole("button", { name: "Previous" }).click();
  await expect(box(page).getByText("1 of 2")).toBeVisible();
  await expect(photo(page, 0)).toBeInViewport({ ratio: 0.9 });
});

test("click zooms in and out; moving to another photo resets it", async ({
  page,
}) => {
  await opener(page, 0).click();
  await animationsSettled(box(page));
  await photo(page, 0).click();
  await expect(
    box(page).getByRole("button", { name: "Zoom out" }),
  ).toBeVisible();
  await expect(photo(page, 0)).toHaveCSS("--zoom", "2.5");
  await photo(page, 0).click();
  await expect(photo(page, 0)).toHaveCSS("--zoom", "1");
  await box(page).getByRole("button", { name: "Zoom in" }).click();
  await expect(photo(page, 0)).toHaveCSS("--zoom", "2.5");
  await page.keyboard.press("ArrowRight");
  await expect(photo(page, 0)).toHaveCSS("--zoom", "1");
  await expect(box(page).getByText("2 of 2")).toBeVisible();
});
