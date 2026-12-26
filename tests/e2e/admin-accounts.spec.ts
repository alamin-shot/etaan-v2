import { expect, test } from "@playwright/test";

import { adminUrl } from "../helpers/admin-e2e";
import { choose } from "../helpers/admin-editor-e2e";
import {
  expectNoAxe,
  expectSaved,
  openPart,
  saveChanges,
  tick,
} from "../helpers/admin-parts-e2e";
import { REAL_URL } from "../helpers/e2e-servers";

// Settings and staff accounts (plan 24 E).
test("shop details and delivery: checked, saved, still there", async ({
  page,
}) => {
  await openPart(page, "/settings");
  await page.getByLabel("Opening hours").fill("Every day, 11 am to 9 pm");
  await page.getByLabel("Facebook").fill("facebook.com/etaan");
  await saveChanges(page);
  await expect(
    page.getByText("Enter an address that starts with https://").first(),
  ).toBeVisible();
  await page.getByLabel("Facebook").fill("https://facebook.com/etaan");
  await saveChanges(page);
  await expectSaved(page);
  await expectNoAxe(page);

  await page.locator('a[href="/admin/settings/delivery"]').click();
  const fee = page.getByLabel("Delivery fee").first();
  await fee.fill("80");
  await page.getByLabel("Days, at least").first().fill("9");
  await saveChanges(page);
  await expect(
    page.getByText("This must be the same as or more than the least days."),
  ).toBeVisible();
  await page.getByLabel("Days, at least").first().fill("1");
  await saveChanges(page);
  await expectSaved(page);
  await page.reload();
  await expect(fee).toHaveValue("80");
  await expectNoAxe(page);
});

test("the owner invites a colleague; the last owner stays", async ({
  page,
}) => {
  await openPart(page, "/staff");
  await page.getByRole("button", { name: "Invite someone" }).click();
  const dialog = page.getByRole("dialog");
  await dialog.getByLabel("Name").fill("Mina Akter");
  await dialog.getByLabel("Work email").fill("support@staff.test");
  await choose(page, "Role", "Order manager");
  await dialog.getByRole("button", { name: "Send invitation" }).click();
  await expect(
    dialog.getByText("This email address already has a staff account."),
  ).toBeVisible();
  await dialog.getByLabel("Work email").fill("mina@staff.test");
  await dialog.getByRole("button", { name: "Send invitation" }).click();
  const row = page.getByRole("row", { name: /Mina Akter/ });
  await expect(row).toContainText("Invited");
  await expectNoAxe(page);

  await page.getByRole("button", { name: "Edit Test Owner" }).first().click();
  await tick(dialog.getByLabel("May sign in"));
  await saveChanges(page);
  await expect(
    dialog.getByText("The shop needs at least one active owner."),
  ).toBeVisible();
});

test("support may not open staff accounts or settings", async ({ page }) => {
  await openPart(page, "/customers", "support");
  for (const path of ["/staff", "/settings"]) {
    await page.goto(adminUrl(REAL_URL, path));
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "You don't have access to this page",
    );
  }
});

test("an invited colleague sets a password", async ({ page }) => {
  await page.goto(adminUrl(REAL_URL, "/invite?token=invite-token-for-tests"));
  await page.waitForLoadState("networkidle");
  await expectNoAxe(page);
  await page
    .getByRole("textbox", { name: "New password" })
    .fill("blue river seven lamps");
  await saveChanges(page, "Save password");
  await expect(page.getByText("Your password is saved.")).toBeVisible();
  await expect(page.getByRole("link", { name: "Go to sign-in" })).toBeVisible();
});
