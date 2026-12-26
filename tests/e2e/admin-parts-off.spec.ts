import { expect, test } from "@playwright/test";

import { adminUrl } from "../helpers/admin-e2e";
import { openOrdersAs } from "../helpers/admin-orders-e2e";

// The parts whose backend isn't ready are off (D-312): no menu entry, a real 404, no file.
const PAGES = [
  "/settings",
  "/settings/delivery",
  "/staff",
  "/customers",
  "/returns",
  "/discounts",
  "/discounts/flash-sales",
  "/content",
  "/content/home",
  "/reports",
  "/reports/export",
  "/invite",
  // Plan 25.
  "/orders/new",
  "/orders/export",
  "/orders/invoices",
  "/orders/labels",
  "/orders/unfinished",
  "/billing",
  "/billing/payments",
  "/billing/payments/export",
  "/billing/payouts",
  "/delivery",
  "/delivery/parcels",
  "/purchases",
  "/suppliers",
  "/stock/history",
  "/stock/count",
  "/products/import",
  "/collections",
  "/customers/export",
  "/media",
  "/expenses",
  "/account",
  // Plan 26.
  "/bin",
  "/content/menu",
  "/products/arrange",
  "/products/changes",
  "/expenses/repeating",
  "/settings/lists",
  "/settings/messages",
  "/staff/roles",
  "/staff/roles/owner",
  "/tasks",
  "/export/suppliers",
];

test("parts that are switched off don't exist", async ({ page, baseURL }) => {
  await openOrdersAs(page, baseURL, "owner@staff.test");
  const menu = page
    .getByRole("navigation", { name: "Main navigation" })
    .first();
  await expect(menu.getByRole("link", { name: "Orders" })).toBeVisible();
  for (const name of ["Returns", "Customers", "Discounts", "Reports"]) {
    await expect(menu.getByRole("link", { name })).toHaveCount(0);
  }
  for (const path of PAGES) {
    const answer = await page.request.get(adminUrl(baseURL, path));
    expect([path, answer.status()]).toEqual([path, 404]);
  }
});
