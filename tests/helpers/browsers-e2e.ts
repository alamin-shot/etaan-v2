import { expect, type Page } from "@playwright/test";

import { live } from "./live";

// On a product page: size M into the bag; returns the open bag.
export async function openBagFrom(page: Page) {
  const add = await live(page.getByRole("button", { name: "Add to bag" }));
  await page
    .getByRole("radiogroup", { name: "Select size" })
    .filter({ visible: true })
    .locator("label", { hasText: /^M/ })
    .click();
  await add.click();
  const drawer = page.getByRole("dialog", { name: "Your bag" });
  await expect(drawer.getByText("Subtotal")).toBeVisible();
  return drawer;
}
