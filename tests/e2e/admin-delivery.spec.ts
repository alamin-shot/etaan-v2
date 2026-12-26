import { expect, test } from "@playwright/test";

import { choose } from "../helpers/admin-editor-e2e";
import {
  confirm,
  expectNoAxe,
  openPart,
  shown,
} from "../helpers/admin-parts-e2e";

// Delivery (plan 25 L): couriers, parcels, labels and unfinished checkouts.
test("a new courier can carry a parcel", async ({ page }) => {
  await openPart(page, "/delivery");
  await page.getByRole("button", { name: "Add courier" }).click();
  const dialog = page.getByRole("dialog");
  await dialog.getByLabel("Name").fill("City Rider");
  await dialog
    .getByLabel("Tracking link (optional)")
    .fill("https://rider.test/");
  await dialog.getByLabel("Fee inside Dhaka").fill("50");
  await dialog.getByLabel("Fee outside Dhaka").fill("110");
  await confirm(page, "Save courier");
  await expect(dialog.getByText(/Enter a link that starts with/)).toBeVisible();
  await dialog
    .getByLabel("Tracking link (optional)")
    .fill("https://rider.test/{number}");
  await expectNoAxe(page);
  await confirm(page, "Save courier");
  await expect(dialog).toHaveCount(0);
  await expect(shown(page.getByText("City Rider")).first()).toBeVisible();
  await expectNoAxe(page);

  await page.getByRole("link", { name: "Parcels", exact: true }).click();
  await page.waitForURL(/delivery\/parcels/);
  await expect(shown(page.getByText("PTH0005")).first()).toBeVisible();
  await expect(
    shown(page.getByRole("link", { name: /^Follow the parcel/ })).first(),
  ).toHaveAttribute("href", "https://courier.test/pathao/PTH0005");
  await expectNoAxe(page);
});

test("a parcel label shows the address and what to collect", async ({
  page,
}) => {
  await openPart(page, "/orders/labels?ids=ord_5");
  await expect(page.getByText("Collect ৳2,770")).toBeVisible();
  await expect(page.getByText("PTH0005")).toBeVisible();
  await expect(page.locator(".parcel-label svg rect").first()).toBeAttached();
  await expectNoAxe(page);
});

test("an unfinished checkout becomes an order", async ({ page }) => {
  await openPart(page, "/orders/unfinished");
  await expectNoAxe(page);
  await shown(
    page.getByRole("button", { name: "Save the result for Hasan Ali" }),
  ).click();
  await choose(page, "What came of it?", "Not interested");
  await confirm(page, "Save result");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(shown(page.getByText("by Test Owner")).first()).toBeVisible();

  await shown(
    page.getByRole("link", { name: "Make an order for Mitu Das" }),
  ).click();
  await page.waitForURL(/checkout=checkout-1/);
  await expect(page.getByLabel("Full name", { exact: true })).toHaveValue(
    "Mitu Das",
  );
  await choose(page, "Where it came from", "Phone");
  await expect(shown(page.getByText("৳1,570"))).toBeVisible();
  await page.getByRole("button", { name: "Create", exact: true }).click();
  await page.waitForURL(/\/orders\/ord_staff_/);
});
