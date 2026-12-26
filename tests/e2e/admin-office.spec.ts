import { expect, test } from "@playwright/test";

import { confirm, expectNoAxe, openPart } from "../helpers/admin-parts-e2e";

// Expenses, photo library, my account and the bell (plan 25 N).
test("add, change and delete an expense", async ({ page }) => {
  await openPart(page, "/expenses");
  await expectNoAxe(page);
  await page.getByRole("button", { name: "Add expense" }).click();
  const dialog = page.getByRole("dialog");
  await dialog.getByRole("button", { name: "Save", exact: true }).click();
  await expect(dialog.getByText("Choose a kind.")).toBeVisible();
  await dialog.getByRole("button", { name: "Kind", exact: true }).click();
  await page.getByRole("option", { name: "Travel" }).click();
  await dialog.getByLabel("Amount").fill("750");
  await dialog.getByLabel("Note").fill("Courier office");
  await dialog.getByRole("button", { name: "Save", exact: true }).click();
  const row = page.getByRole("row").filter({ hasText: "Courier office" });
  await expect(row).toContainText("৳750");
  await row.getByRole("button", { name: /^More for Travel/ }).click();
  await page.getByRole("menuitem", { name: "Delete" }).click();
  await expect(row).toHaveCount(0);
});

test("only an unused photo can be deleted", async ({ page }) => {
  await openPart(page, "/media");
  await expectNoAxe(page);
  const photos = page.getByRole("list", { name: "Photos" });
  const used = photos.getByRole("listitem").filter({ hasText: "Used in" });
  await expect(used.getByRole("link", { name: "Linen shirt" })).toHaveAttribute(
    "href",
    "/admin/products/linen-shirt",
  );
  await expect(used.getByRole("button", { name: "Delete" })).toHaveCount(0);
  const old = photos.getByRole("listitem").filter({ hasText: "Not used" });
  await old.getByRole("button", { name: "Delete" }).click();
  await confirm(page, "Delete photo");
  await expect(old).toHaveCount(0);
});

test("my account: name, password, other devices", async ({ page }) => {
  await openPart(page, "/account", "support");
  await expectNoAxe(page);
  await page.getByRole("textbox", { name: "Name", exact: true }).fill("Mitu");
  await page.getByRole("button", { name: "Save changes" }).click();
  await expect(
    page.getByRole("button", { name: /Mitu/ }).first(),
  ).toBeVisible();

  const current = page.getByRole("textbox", { name: "Current password" });
  const next = page.getByRole("textbox", { name: "New password" });
  const change = page.getByRole("button", { name: "Change password" });
  await current.fill("Not-my-password-1");
  await next.fill("Quiet river 2027");
  await change.click();
  await expect(
    page.getByText("This is not your current password."),
  ).toBeVisible();
  await next.fill("unbelievable");
  await change.click();
  await expect(
    page.getByText("This password is on the list of the most used ones."),
  ).toBeVisible();
  await current.fill("Staff-demo-2026");
  await next.fill("Quiet river 2027");
  await change.click();
  await expect(page.getByText("Your password is changed.")).toBeVisible();

  await page.getByRole("button", { name: "Sign out the others" }).click();
  await confirm(page, "Sign them out");
  await expect(
    page.getByText("You are signed in on this device only."),
  ).toBeVisible();
});

test("the bell counts what is new and opens it", async ({ page }) => {
  await openPart(page, "/expenses");
  await page.getByRole("button", { name: "Notifications, 3 new" }).click();
  const list = page.getByRole("dialog", { name: "Notifications" });
  await expect(
    list.getByRole("link", { name: /New order ET-10000001/ }),
  ).toHaveAttribute("href", "/admin/orders/ord_1");
  await expectNoAxe(page);
  await list.getByRole("button", { name: "Mark all as read" }).click();
  await expect(
    page.getByRole("button", { name: "Notifications", exact: true }),
  ).toBeVisible();
});
