import { expect, test } from "@playwright/test";

import { choose } from "../helpers/admin-editor-e2e";
import { confirm, expectNoAxe, openPart } from "../helpers/admin-parts-e2e";

// Customers (plan 24 F): find one, write a note, block the number, and the warning on the order.
test("filter, note, block and allow again", async ({ page }) => {
  await openPart(page, "/customers");
  await expectNoAxe(page);
  await choose(page, "Show", "Refused a parcel");
  await expect(page).toHaveURL(/status=refused/);
  await expect(page.getByRole("table")).not.toContainText("Nadia Rahman");
  await page
    .getByRole("table")
    .getByRole("link", { name: "Rafi Karim" })
    .click();
  await expect(
    page.getByRole("heading", { level: 1, name: "Rafi Karim" }),
  ).toBeVisible();
  await page.waitForLoadState("networkidle");
  await expectNoAxe(page);

  await page.getByLabel("Add a note").fill("Call before shipping.");
  await page.getByRole("button", { name: "Add note" }).click();
  await expect(
    page.getByRole("listitem").filter({ hasText: "Call before shipping." }),
  ).toContainText("Test Owner");

  await page.getByRole("button", { name: "Block this number" }).click();
  await page.getByRole("dialog").getByLabel("Reason").fill("Refused 3 times");
  await confirm(page, "Block this number");
  await expect(
    page.getByText("This number can't order. Reason: Refused 3 times"),
  ).toBeVisible();
  await page.getByRole("button", { name: "Allow orders again" }).click();
  await confirm(page, "Allow orders again");
  await expect(page.getByText("This number can order.")).toBeVisible();
});

test("add a customer, tag them, and only the owner downloads the list", async ({
  page,
}) => {
  await openPart(page, "/customers");
  const download = page.waitForEvent("download");
  await page.getByRole("link", { name: "Export CSV" }).click();
  expect((await download).suggestedFilename()).toMatch(/\.csv$/);
  await page.getByRole("link", { name: "Add customer" }).click();
  await page.getByRole("textbox", { name: "Full name" }).fill("Rima");
  await page.getByRole("textbox", { name: "Phone number" }).fill("01711000001");
  await expectNoAxe(page);
  await page.getByRole("button", { name: "Create" }).click();
  await expect(page.getByText("already")).toBeVisible();
  await page.getByRole("textbox", { name: "Phone number" }).fill("01711000009");
  await page.getByRole("textbox", { name: "Tags" }).fill("friend");
  await page.getByRole("button", { name: "Create" }).click();
  await expect(
    page.getByRole("heading", { level: 1, name: "Rima" }),
  ).toBeVisible();
  await expect(page.getByText("friend").first()).toBeVisible();
});

test("support sees customers but may not block; the order warns", async ({
  page,
}) => {
  await openPart(page, "/customers/cus_nadia", "support");
  await expect(page.getByLabel("Add a note")).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Block this number" }),
  ).toHaveCount(0);
  await openPartAgain(page);
});

async function openPartAgain(page: Parameters<typeof openPart>[0]) {
  const { origin } = new URL(page.url());
  await page.goto(`${origin}/admin/orders/ord_3`);
  await expect(
    page.getByText(
      "This number refused 3 parcels before. Call the customer before you ship.",
    ),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Open the customer" }),
  ).toHaveAttribute("href", "/admin/customers/cus_rafi");
}
