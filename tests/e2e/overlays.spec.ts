import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const WCAG_TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

test.beforeEach(async ({ page }) => {
  await page.goto("/en/dev/ui");
  await expect(page.locator("[data-preview=menus]")).toBeVisible();
  // Wait for hydration in dev mode before using keyboard handlers.
  await page.waitForLoadState("networkidle");
});

test("Modal: opens, locks scroll, passes axe, closes with animation and returns focus", async ({
  page,
}) => {
  const trigger = page.getByRole("button", { name: "Open modal" }).first();
  await trigger.click();
  const dialog = page.getByRole("dialog", { name: "Size guide" });
  await expect(dialog).toBeVisible();
  await expect(page.locator("html")).toHaveAttribute("data-scroll-locked", "");
  const axe = await new AxeBuilder({ page })
    .include("dialog[open]")
    .withTags(WCAG_TAGS)
    .analyze();
  expect(axe.violations).toEqual([]);

  await page.keyboard.press("Escape");
  await expect(dialog).toHaveAttribute("data-closing", "");
  await expect(dialog).toBeHidden();
  await expect(page.locator("html")).not.toHaveAttribute("data-scroll-locked");
  await expect(trigger).toBeFocused();
});

test("Drawer: backdrop click closes it", async ({ page }) => {
  await page
    .getByRole("button", { name: "Open drawer (right)" })
    .first()
    .click();
  const drawer = page.getByRole("dialog", { name: "Open basket" });
  await expect(drawer).toBeVisible();
  await page.mouse.click(10, 300);
  await expect(drawer).toBeHidden();
});

test("Select: keyboard choice", async ({ page }) => {
  const select = page.getByRole("button", { name: "Sort by" }).first();
  await select.focus();
  await page.keyboard.press("ArrowDown");
  await expect(
    page.getByRole("option", { name: "Newest" }).first(),
  ).toBeFocused();
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");
  await expect(select).toHaveText(/Price: low to high/);
  await expect(select).toBeFocused();
});

for (const mode of ["native popover", "fallback (no popover API)"]) {
  test(`Dropdown and popover work with ${mode}`, async ({ page }) => {
    if (mode.startsWith("fallback")) {
      await page.addInitScript(() => {
        Reflect.deleteProperty(HTMLElement.prototype, "showPopover");
        Reflect.deleteProperty(HTMLElement.prototype, "hidePopover");
      });
      // A reload needs the same hydration wait as the first load.
      await page.reload({ waitUntil: "networkidle" });
    }
    const trigger = page.getByRole("button", { name: "Account" }).first();
    await trigger.click();
    const first = page.getByRole("menuitem", { name: "Orders" }).first();
    await expect(first).toBeVisible();
    await expect(first).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(first).toBeHidden();
    await expect(trigger).toBeFocused();

    await page.getByRole("button", { name: "Open popover" }).first().click();
    await expect(
      page.getByText("Anything can sit in a popover.").first(),
    ).toBeVisible();
    await page.mouse.click(5, 5);
    await expect(
      page.getByText("Anything can sit in a popover.").first(),
    ).toBeHidden();
  });
}
