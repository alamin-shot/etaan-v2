import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

// One accessibility scan per component section, each section shows light and dark.
const SECTIONS = [
  "colors",
  "type",
  "icon",
  "loader",
  "skeleton",
  "badge",
  "card",
  "price-tag",
  "button",
  "icon-button",
  "text-fields",
  "choices",
  "swatch",
  "quantity",
  "dialogs",
  "menus",
  "tabs",
  "accordion",
  "pagination",
  "rating",
  "slider",
  "carousel",
  "dates",
  "skeletons",
  "shared",
  "feedback",
];
const WCAG_TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

test.describe("UI preview", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/dev/ui");
    await expect(page.locator("[data-preview=skeleton]")).toBeVisible();
  });

  for (const section of SECTIONS) {
    test(`${section}: no WCAG 2.2 AA violations in light and dark`, async ({
      page,
    }) => {
      const results = await new AxeBuilder({ page })
        .include(`[data-preview="${section}"]`)
        .withTags(WCAG_TAGS)
        .analyze();
      expect(results.violations).toEqual([]);
    });
  }
});
