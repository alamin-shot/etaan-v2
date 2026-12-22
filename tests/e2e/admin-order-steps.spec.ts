import { expect, test } from "@playwright/test";

import {
  expectStatus,
  openOrdersAs,
  takeStep,
} from "../helpers/admin-orders-e2e";
import { choose, expectAccessible } from "../helpers/checkout-e2e";
import { ADMIN_DATA_URL } from "../helpers/e2e-servers";
import { placeGuestOrder, track } from "../helpers/orders-e2e";

test.use({ baseURL: ADMIN_DATA_URL });

// One order from the shop to the customer's door (L11).
test("staff correct, note, confirm, pack, ship and deliver; the customer sees it", async ({
  page,
  context,
  browser,
  baseURL,
}) => {
  test.setTimeout(120_000);
  const { number, phone, id } = await placeGuestOrder(page, context);
  const staff = await (await browser.newContext()).newPage();
  await openOrdersAs(staff, baseURL, "orders@staff.test", `/orders/${id}`);
  await expect(
    staff.getByRole("heading", { level: 1, name: number }),
  ).toBeVisible();

  await staff.getByRole("button", { name: "Correct details" }).click();
  // Back to the top: axe counts a link half under the sticky bar as too small.
  await staff.evaluate(() => window.scrollTo(0, 0));
  await expectAccessible(staff);
  await staff.getByLabel("House, road and street").fill("House 9, Road 4");
  await staff.getByRole("button", { name: "Save details" }).click();
  await expect(staff.getByText("House 9, Road 4")).toBeVisible();
  await staff.getByLabel("Add a note").fill("Called, will be home at 5.");
  await staff.getByRole("button", { name: "Add note" }).click();
  await expect(
    staff.getByRole("listitem").getByText("Called, will be home at 5."),
  ).toBeVisible();

  await takeStep(staff, "Confirm order", "Confirmed");
  await expect(staff.getByRole("button", { name: "Cancel order" })).toHaveCount(
    0,
  );
  await takeStep(staff, "Mark as packed", "Packed");

  await staff.getByRole("button", { name: "Ship order" }).click();
  const dialog = staff.getByRole("dialog", { name: `Ship order ${number}` });
  await dialog.getByRole("button", { name: "Ship order" }).click();
  await expect(dialog.getByText("Enter the tracking number.")).toBeVisible();
  await expectAccessible(staff);
  await choose(staff, "Courier", "Pathao");
  await dialog.getByLabel("Tracking number").fill("PTH-12345");
  await dialog.getByRole("button", { name: "Ship order" }).click();
  await expect(dialog).toBeHidden();
  await expect(staff.getByText("PTH-12345")).toBeVisible();
  await expect(
    staff.getByRole("button", { name: "Correct details" }),
  ).toHaveCount(0);

  await page.goto("/track");
  await track(page, number, phone);
  await expect(page.getByText("PTH-12345")).toBeVisible();

  await staff.getByRole("button", { name: "Mark as delivered" }).click();
  await staff
    .getByRole("dialog", { name: "Mark as delivered" })
    .getByRole("button", { name: "Mark as delivered" })
    .click();
  await expectStatus(staff, "Delivered");
  await expect(staff.getByText("Collected", { exact: true })).toBeVisible();
  await staff.context().close();
});
