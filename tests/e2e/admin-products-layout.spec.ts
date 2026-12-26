import { expect, test } from "@playwright/test";

import { adminUrl, staffSignIn } from "../helpers/admin-e2e";
import { choose } from "../helpers/checkout-e2e";

// Plan 24 batch B on products: "More filters", and the editor's two columns with the shop link.
test("rare filters wait behind a button that counts them; an active product links to the shop", async ({
  page,
  baseURL,
}) => {
  await page.goto(adminUrl(baseURL, "/"));
  await staffSignIn(page, "viewer@staff.test");
  await page.goto(adminUrl(baseURL, "/products?status=active"));
  await page.waitForLoadState("networkidle");
  await page.getByRole("button", { name: "More filters", exact: true }).click();
  await choose(page, "Type", "Shirt");
  await page.waitForURL(/type=/);
  await expect(
    page.getByRole("button", { name: "More filters (1)" }),
  ).toBeVisible();
  await page
    .getByRole("table")
    .locator('a[href^="/admin/products/prd_"]')
    .first()
    .click();
  const link = page.getByRole("link", { name: "View in the shop" });
  const href = (await link.getAttribute("href")) ?? "";
  expect(href).toMatch(/^\/p\/[a-z0-9-]+$/);
  expect(
    (await page.request.get(new URL(href, baseURL).toString())).status(),
  ).toBe(200);
});
