import { expect, test } from "@playwright/test";

import { adminUrl } from "../helpers/admin-e2e";
import { firstOrderLink, openOrdersAs } from "../helpers/admin-orders-e2e";
import { choose, expectAccessible } from "../helpers/checkout-e2e";
import { ADMIN_DATA_URL } from "../helpers/e2e-servers";

test.use({ baseURL: ADMIN_DATA_URL });

// The staff orders list (L10).
test("list: rows in the server HTML, filters in the URL, search by number", async ({
  page,
  baseURL,
}) => {
  await openOrdersAs(page, baseURL, "orders@staff.test");
  const html = await (
    await page.request.get(adminUrl(baseURL, "/orders"))
  ).text();
  expect(html).toMatch(/ET-\d{8}/);
  await expectAccessible(page);

  await choose(page, "Delivery", "Cancelled");
  await page.waitForURL(/status=cancelled/);
  const rows = page.getByRole("table").getByRole("row");
  await expect(rows.nth(1)).toContainText("Cancelled");
  await expect(rows.nth(1)).toContainText("Nothing due");

  const number = (await firstOrderLink(page).textContent()) ?? "";
  await page.goto(adminUrl(baseURL, `/orders?q=${number}`));
  await expect(rows).toHaveCount(2);
  await firstOrderLink(page).click();
  await expect(
    page.getByRole("heading", { level: 1, name: number }),
  ).toBeVisible();
  await expect(page.getByText("No more steps for this order.")).toBeVisible();
  await expectAccessible(page);
});

test("Owner marks collected cash as settled; an order manager can only print", async ({
  page,
  browser,
  baseURL,
}) => {
  test.setTimeout(60_000);
  const path = "/orders?payment=collected";
  await openOrdersAs(page, baseURL, "owner@staff.test", path);
  const number = (await firstOrderLink(page).textContent()) ?? "";
  const box = page.getByRole("checkbox", { name: new RegExp(number) });
  await box.focus();
  await page.keyboard.press("Space");
  await page.getByRole("button", { name: "Mark as settled" }).click();
  await page
    .getByRole("dialog", { name: "Mark the selected orders as settled?" })
    .getByRole("button", { name: "Mark as settled" })
    .click();
  await expect(page.getByText("Orders marked as settled: 1.")).toBeVisible();
  await expect(page.getByRole("link", { name: number })).toHaveCount(0);

  const other = await (await browser.newContext()).newPage();
  await openOrdersAs(other, baseURL, "orders@staff.test", path);
  const first = (await firstOrderLink(other).textContent()) ?? "";
  await other.getByRole("checkbox", { name: new RegExp(first) }).focus();
  await other.keyboard.press("Space");
  const bar = other.getByRole("region", { name: "Bulk actions" });
  await expect(bar.getByRole("link")).toHaveText("Print packing slips");
  await expect(bar.getByRole("button")).toHaveText("Clear selection");
  await other.context().close();
});

test("phone: no sideways scroll; an unknown order is not found", async ({
  page,
  baseURL,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await openOrdersAs(page, baseURL, "support@staff.test");
  await expect(page.getByRole("table")).toHaveCount(0);
  await expect(
    page.getByRole("link", { name: /^Call / }).first(),
  ).toHaveAttribute("href", /^tel:\+8801\d{9}$/);
  await expect(page.getByRole("main").getByRole("checkbox")).toHaveCount(0);
  await expectAccessible(page);
  const extra = () =>
    page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
  expect(await extra()).toBeLessThanOrEqual(0);
  await firstOrderLink(page).click();
  await expect(page.getByRole("region", { name: "Notes" })).toBeVisible();
  expect(await extra()).toBeLessThanOrEqual(0);
  await page.goto(adminUrl(baseURL, "/orders/no-such-order"));
  await expect(page.getByRole("region", { name: "Notes" })).toHaveCount(0);
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    /not found|find/i,
  );
});
