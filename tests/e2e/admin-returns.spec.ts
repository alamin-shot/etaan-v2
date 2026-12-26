import { expect, test } from "@playwright/test";
import type { Page } from "@playwright/test";

import { choose } from "../helpers/admin-editor-e2e";
import {
  confirm,
  expectNoAxe,
  openPart,
  tick,
} from "../helpers/admin-parts-e2e";

const press = (page: Page, name: string) =>
  page.getByRole("button", { name, exact: true }).click();

async function openReturn(page: Page, order: string) {
  await openPart(page, `/orders/${order}`);
  await press(page, "Open a return");
  const drawer = page.getByRole("dialog");
  // Bought at a sale price: exchange only.
  await expect(
    drawer.getByText("Bought at a sale price: exchange only."),
  ).toBeVisible();
  await tick(drawer.getByLabel("Linen shirt, White, M"));
  await choose(page, "Reason", "Wrong size");
  await expectNoAxe(page);
  await drawer.getByRole("button", { name: "Open the return" }).click();
  await expect(page).toHaveURL(/\/admin\/returns\/ret_\d+$/);
  await page.waitForLoadState("networkidle");
}

// Returns and refunds (plan 24 F): from the order to the recorded payment.
test("return, receive, refund, approve, sent", async ({ page }) => {
  await openReturn(page, "ord_1");
  await expect(page.getByText("Waiting for the parcel")).toBeVisible();
  await expectNoAxe(page);
  await press(page, "Parcel received");
  await tick(page.getByRole("dialog").getByRole("checkbox"));
  await confirm(page, "Parcel received");
  await expect(page.getByText("Back in stock", { exact: true })).toBeVisible();

  await press(page, "Ask for a refund");
  const dialog = page.getByRole("dialog");
  await dialog.getByLabel("Amount").fill("9000");
  await choose(page, "Sent with", "bKash");
  await dialog.getByLabel("bKash or Nagad number").fill("01711000002");
  await confirm(page, "Ask for approval");
  await expect(
    dialog.getByText(/not more than the most allowed/),
  ).toBeVisible();
  await dialog.getByLabel("Amount").fill("1500");
  await confirm(page, "Ask for approval");
  await expect(page.getByText("Waiting for approval").first()).toBeVisible();

  await press(page, "Approve");
  await confirm(page, "Approve");
  await expect(page.getByText("Approved, not sent yet")).toBeVisible();
  await press(page, "Money sent");
  await dialog.getByLabel("Transaction number or receipt").fill("TX12345");
  await confirm(page, "Money sent");
  await expect(page.getByText("This case is closed.")).toBeVisible();
  await expect(page.getByText("TX12345")).toBeVisible();
  await expectNoAxe(page);
});

test("a case can be cancelled, and the item may come back again", async ({
  page,
}) => {
  await openReturn(page, "ord_2");
  await press(page, "Cancel this case");
  await page.getByRole("dialog").getByLabel("Reason").fill("Keeps it");
  await confirm(page, "Cancel this case");
  await expect(page.getByText("This case is closed.")).toBeVisible();
  await page.getByRole("link", { name: "Open order ET-10000002" }).click();
  await expect(
    page.getByRole("button", { name: "Open a return" }),
  ).toBeVisible();
});
