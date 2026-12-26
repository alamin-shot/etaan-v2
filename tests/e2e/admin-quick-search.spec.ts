import { expect, test } from "@playwright/test";

import { firstOrderLink, openOrdersAs } from "../helpers/admin-orders-e2e";
import { expectAccessible } from "../helpers/checkout-e2e";
import { ADMIN_DATA_URL } from "../helpers/e2e-servers";

test.use({ baseURL: ADMIN_DATA_URL });

// Ctrl K finds orders and products (plan 24 batch B).
test("an order by its number, a product by its name; only what the role may see", async ({
  page,
  browser,
  baseURL,
}) => {
  test.setTimeout(60_000);
  await openOrdersAs(page, baseURL, "orders@staff.test");
  const number = (await firstOrderLink(page).textContent()) ?? "";
  await page.keyboard.press("Control+K");
  const input = page.getByRole("combobox", { name: "Search the admin" });
  await input.fill(number);
  const orders = page.getByRole("group", { name: "Orders" });
  await expect(orders.getByRole("option")).toHaveCount(1);
  await expectAccessible(page);
  await input.press("Enter");
  await expect(
    page.getByRole("heading", { level: 1, name: number }),
  ).toBeVisible();

  await page.keyboard.press("Control+K");
  await input.fill("shirt");
  const product = page
    .getByRole("group", { name: "Products" })
    .getByRole("option")
    .first();
  await expect(product).toContainText(/shirt/i);
  await product.click();
  await expect(page).toHaveURL(/\/admin\/products\/prd_/);

  const content = await (await browser.newContext()).newPage();
  await openOrdersAs(content, baseURL, "content@staff.test", "/");
  await content.keyboard.press("Control+K");
  await content
    .getByRole("combobox", { name: "Search the admin" })
    .fill(number);
  await expect(content.getByText(`Nothing matches "${number}".`)).toBeVisible();
  await content.context().close();
});
