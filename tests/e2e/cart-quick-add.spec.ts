import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

// Quick add from a product card (L5, D-138): one shared size sheet → toast → "View bag".
test("quick add: size sheet, toast with View bag, then the drawer", async ({
  page,
}) => {
  await page.goto("/c/men", { waitUntil: "networkidle" });
  const plus = page.getByRole("button", { name: /^Quick add / }).first();
  const name = ((await plus.getAttribute("aria-label")) ?? "").replace(
    "Quick add ",
    "",
  );
  await plus.click();
  const sheet = page.getByRole("dialog", { name: `Choose a size for ${name}` });
  const size = sheet.locator("button:not([disabled])", { hasText: /^\w+$/ });
  await expect(size.first()).toBeVisible();
  const axe = await new AxeBuilder({ page }).include("dialog[open]").analyze();
  expect(axe.violations).toEqual([]);

  await size.first().click();
  await expect(sheet).toBeHidden();
  const toast = page
    .getByRole("status")
    .filter({ hasText: "Added to your bag" });
  await expect(toast).toBeVisible();
  await expect(
    page.getByRole("button", { name: /1 item in your bag/ }),
  ).toBeVisible();
  await toast.getByRole("button", { name: "View bag" }).click();
  const drawer = page.getByRole("dialog", { name: "Your bag" });
  await expect(drawer.getByText(name)).toBeVisible();
});
