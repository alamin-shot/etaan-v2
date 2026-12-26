import { expect, test } from "@playwright/test";

import { adminUrl } from "../helpers/admin-e2e";
import { firstOrderLink, openOrdersAs } from "../helpers/admin-orders-e2e";
import { expectAccessible } from "../helpers/checkout-e2e";
import { ADMIN_DATA_URL } from "../helpers/e2e-servers";

test.use({ baseURL: ADMIN_DATA_URL });

// Plan 24 batch B on orders: tabs, several packing slips, contact buttons, step line.
test("a tab opens the list it counted; ticked orders print one slip each", async ({
  page,
  baseURL,
}) => {
  test.setTimeout(60_000);
  await openOrdersAs(page, baseURL, "orders@staff.test");
  const tabs = page.getByRole("navigation", { name: "Order lists" });
  const onTheWay = tabs.getByRole("link", { name: /^On the way \(\d+\)$/ });
  const count = /\((\d+)\)/.exec((await onTheWay.textContent()) ?? "")?.[1];
  await onTheWay.click();
  await page.waitForURL(/status=shipped/);
  await expect(onTheWay).toHaveAttribute("aria-current", "page");
  await expect(page.getByText(new RegExp(` of ${count}$`))).toBeVisible();

  await tabs.getByRole("link", { name: "All orders" }).click();
  await expect(page).toHaveURL(/\/orders$/);
  const boxes = page.getByRole("table").getByRole("checkbox");
  for (const index of [1, 2]) {
    await boxes.nth(index).focus();
    await page.keyboard.press("Space");
  }
  await expectAccessible(page); // ticked rows too
  const opened = page.waitForEvent("popup");
  await page.getByRole("link", { name: "Print packing slips" }).click();
  const slips = await opened;
  await expect(
    slips.getByRole("heading", { level: 1, name: "Packing slips (2)" }),
  ).toBeVisible();
  await expect(slips.getByRole("article")).toHaveCount(2);
  await expectAccessible(slips);
  await slips.emulateMedia({ media: "print" });
  await expect(slips.getByRole("button", { name: "Print" })).toBeHidden();
  const pages = (await slips.pdf())
    .toString("latin1")
    .match(/\/Type \/Page\b/g);
  expect(pages).toHaveLength(2);
});

test("print page: no orders, unknown orders, and roles that may not", async ({
  page,
  browser,
  baseURL,
}) => {
  await openOrdersAs(
    page,
    baseURL,
    "orders@staff.test",
    "/orders/packing-slips",
  );
  await expect(page.getByText(/^No orders to print/)).toBeVisible();
  await page.goto(adminUrl(baseURL, "/orders/packing-slips?ids=nope"));
  await expect(
    page.getByText("Orders that could not be found: 1."),
  ).toBeVisible();
  const support = await (await browser.newContext()).newPage();
  await openOrdersAs(
    support,
    baseURL,
    "support@staff.test",
    "/orders/packing-slips?ids=nope",
  );
  await expect(support).toHaveURL(/\/403/);
  await support.context().close();
});

test("an order shows its steps and three ways to reach the customer", async ({
  page,
  context,
  baseURL,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await openOrdersAs(
    page,
    baseURL,
    "support@staff.test",
    "/orders?status=shipped",
  );
  await firstOrderLink(page).click();
  const steps = page.getByRole("list", { name: "Order steps" });
  await expect(steps.getByRole("listitem")).toHaveCount(5);
  await expect(steps.locator('[aria-current="step"]')).toContainText("Shipped");
  await expect(page.getByRole("link", { name: /^WhatsApp / })).toHaveAttribute(
    "href",
    /^https:\/\/wa\.me\/8801\d{9}$/,
  );
  await page.getByRole("button", { name: "Copy number" }).click();
  await expect(page.getByRole("button", { name: "Copied" })).toBeVisible();
  const copied = await page.evaluate(() => navigator.clipboard.readText());
  expect(copied).toMatch(/^01\d{9}$/);
});
