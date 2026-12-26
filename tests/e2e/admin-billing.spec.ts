import { expect, test } from "@playwright/test";

import { choose } from "../helpers/admin-editor-e2e";
import {
  confirm,
  expectNoAxe,
  openPart,
  shown,
  tick,
} from "../helpers/admin-parts-e2e";

// Billing (plan 25 K): money written down by hand, never moved by the admin.
test("an advance, its correction and the invoice", async ({ page }) => {
  await openPart(page, "/orders/ord_4");
  const panel = page.getByRole("region", { name: "Payment", exact: true });
  await panel.getByRole("button", { name: "Record payment" }).click();
  const dialog = page.getByRole("dialog");
  await confirm(page, "Record payment");
  await expect(dialog.getByText("Choose how it was paid.")).toBeVisible();
  await choose(page, "Paid by", "bKash");
  await dialog.getByLabel("Amount").fill("5000");
  await dialog.getByLabel("Transaction number").fill("BKX12345");
  await confirm(page, "Record payment");
  await expect(
    dialog.getByText("That is more than the order still costs."),
  ).toBeVisible();
  await dialog.getByLabel("Amount").fill("500");
  await confirm(page, "Record payment");
  await expect(dialog).toHaveCount(0);
  await expect(panel).toContainText("bKash BKX12345");
  await expect(panel).toContainText("৳2,270");
  await expectNoAxe(page);

  await panel
    .getByRole("button", { name: "Correct the payment of ৳500" })
    .click();
  await dialog.getByLabel("Reason").fill("Wrong order.");
  await confirm(page, "Correct");
  await expect(dialog).toHaveCount(0);
  await expect(panel).toContainText("Corrected");
  await expect(panel).toContainText("৳2,770");

  await page.goto(page.url().replace(/ord_4.*/, "invoices?ids=ord_4,ord_1"));
  await expect(
    page.getByRole("heading", { name: "Invoices (2)" }),
  ).toBeVisible();
  await expect(page.getByText("INV-2026-00004")).toBeVisible();
});

test("a courier's payout that is too small", async ({ page }) => {
  await openPart(page, "/billing");
  await expect(
    page.getByRole("heading", { name: "Money held by couriers" }),
  ).toBeVisible();
  await expectNoAxe(page);
  await page.getByRole("link", { name: "Record a payout from Pathao" }).click();
  await page.waitForURL(/courier=pathao/);
  await tick(shown(page.getByLabel(/^ET-10000001/)));
  await tick(shown(page.getByLabel(/^ET-10000002/)));
  await expect(shown(page.getByText("৳2,710"))).toBeVisible();
  await page.getByLabel("Amount received").fill("2700");
  await page.getByLabel("Reference").fill("PTH-77");
  await expectNoAxe(page);
  await page.getByRole("button", { name: "Create" }).click();
  await page.waitForURL(/payouts\/payout-/);
  await expect(page.getByText("Too little")).toBeVisible();
  await page.getByRole("button", { name: "Explain the difference" }).click();
  await page.getByLabel("What happened").fill("Rounded down.");
  await confirm(page, "Save explanation");
  await expect(shown(page.getByText("Rounded down."))).toBeVisible();
});

test("payments, invoices and the invoice settings", async ({ page }) => {
  await openPart(page, "/billing/payments");
  await expect(page.getByRole("link", { name: "Export CSV" })).toBeVisible();
  await page.getByRole("link", { name: "Invoices", exact: true }).click();
  await page.waitForURL(/billing\/invoices/);
  await expect(shown(page.getByText("INV-2026-00001")).first()).toBeVisible();
  await expectNoAxe(page);
  await page.goto(page.url().replace(/billing.*/, "settings/invoice"));
  await page.getByLabel("BIN").fill("12");
  await page.getByRole("button", { name: "Save changes" }).click();
  await expect(page.getByText("A BIN has 13 digits.")).toBeVisible();
});
