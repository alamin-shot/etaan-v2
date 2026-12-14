import { expect, test } from "@playwright/test";

import { animationsSettled } from "../helpers/animations";

// D-206: the default drawer is a bottom sheet below md and a right panel from md; no shift behind it.
for (const [width, side] of [
  [360, "bottom"],
  [1280, "right"],
] as const) {
  test(`auto drawer is a ${side} panel at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/en/dev/ui", { waitUntil: "networkidle" });
    const opener = page.getByRole("button", { name: /\(auto\)/ }).first();
    await opener.scrollIntoViewIfNeeded();
    const before = await opener.evaluate((el) => el.getBoundingClientRect().x);
    await opener.click();
    const dialog = page.locator('dialog[data-side="auto"][open]').first();
    await expect(dialog).toBeVisible();
    await animationsSettled(dialog);
    // Scroll lock pads the page by the scrollbar width: nothing shifts behind the drawer.
    expect(await opener.evaluate((el) => el.getBoundingClientRect().x)).toBe(
      before,
    );
    const box = await dialog.evaluate((el) =>
      el.getBoundingClientRect().toJSON(),
    );
    expect(Math.round(box.right)).toBe(width);
    if (side === "bottom") {
      expect(Math.round(box.bottom)).toBe(800);
      expect(box.height).toBeLessThanOrEqual(800 * 0.85 + 1);
      expect(Math.round(box.width)).toBe(width);
    } else {
      expect(box.height).toBe(800);
      expect(box.width).toBeLessThanOrEqual(400);
    }
    const handle = dialog.locator("span[aria-hidden]").first();
    await (side === "bottom"
      ? expect(handle).toBeVisible()
      : expect(handle).toBeHidden());
  });
}
