import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

import { animationsSettled } from "../helpers/animations";

// axe on the shell (header, menu, footer) in both themes.
const WCAG_TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

for (const theme of ["light", "dark"]) {
  test(`shell is accessible (${theme})`, async ({ page }) => {
    await page.addInitScript((t) => localStorage.setItem("theme", t), theme);
    await page.goto("/", { waitUntil: "networkidle" });
    await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
    // Stop the marquee so contrast is measured on a still frame.
    await page.emulateMedia({ reducedMotion: "reduce" });

    const closed = await new AxeBuilder({ page })
      .withTags(WCAG_TAGS)
      .include("header")
      .include("footer")
      .include("[role=region]")
      .analyze();
    expect(closed.violations).toEqual([]);

    await page.getByRole("button", { name: "Open menu" }).click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await animationsSettled(page.getByRole("dialog"));
    const open = await new AxeBuilder({ page })
      .withTags(WCAG_TAGS)
      .include("dialog")
      .analyze();
    expect(open.violations).toEqual([]);
  });
}
