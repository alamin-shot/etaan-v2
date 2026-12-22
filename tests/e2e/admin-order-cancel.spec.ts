import { expect, test } from "@playwright/test";

import { adminUrl } from "../helpers/admin-e2e";
import { openOrdersAs, openReady, takeStep } from "../helpers/admin-orders-e2e";
import { expectAccessible } from "../helpers/checkout-e2e";
import { ADMIN_DATA_URL } from "../helpers/e2e-servers";
import { placeGuestOrder } from "../helpers/orders-e2e";

test.use({ baseURL: ADMIN_DATA_URL });

// Cancelling, the print pages and what a role may open (L11).
test("Admin cancels with a reason; print pages need the right role", async ({
  page,
  context,
  browser,
  baseURL,
}) => {
  test.setTimeout(120_000);
  const { number, id } = await placeGuestOrder(page, context);
  const staff = await (await browser.newContext()).newPage();
  await openOrdersAs(staff, baseURL, "admin@staff.test", `/orders/${id}`);
  const opened = staff.waitForEvent("popup");
  await staff.getByRole("link", { name: "Packing slip" }).click();
  const slip = await opened;
  await expect(slip.getByText(/^Cash to collect: ৳/)).toBeVisible();
  await expect(slip.getByRole("columnheader")).toHaveCount(3);
  await expectAccessible(slip);
  await staff.goto(adminUrl(baseURL, `/orders/${id}/invoice`));
  await expect(staff.getByRole("columnheader")).toHaveCount(5);
  await expectAccessible(staff);

  await openReady(staff, baseURL, `/orders/${id}`);
  await takeStep(staff, "Confirm order", "Confirmed");
  await staff.getByRole("button", { name: "Cancel order" }).click();
  const dialog = staff.getByRole("dialog", {
    name: `Cancel order ${number}?`,
  });
  await dialog.getByRole("textbox", { name: "Reason" }).fill("Customer asked");
  await dialog.getByRole("button", { name: "Cancel order" }).click();
  await expect(staff.getByText("Reason: Customer asked")).toBeVisible();
  await expect(staff.getByText("No more steps for this order.")).toBeVisible();
  await staff.context().close();

  const support = await (await browser.newContext()).newPage();
  await openOrdersAs(support, baseURL, "support@staff.test", `/orders/${id}`);
  await expect(support.getByRole("link", { name: "Invoice" })).toHaveCount(0);
  await support.goto(adminUrl(baseURL, `/orders/${id}/invoice`));
  await expect(support).toHaveURL(/\/403/);
  await support.context().close();
});
