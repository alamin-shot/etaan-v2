import { expect, test } from "@playwright/test";

import {
  confirm,
  expectNoAxe,
  expectSaved,
  openPart,
  saveChanges,
  tick,
} from "../helpers/admin-parts-e2e";

// The owner runs the shop without a developer (plan 26 C).
test("shop menu: add a link, a wrong one, back again", async ({ page }) => {
  await openPart(page, "/content/menu");
  await expectNoAxe(page);
  const add = page.getByRole("button", { name: "Add link" });
  await add.nth(1).click();
  const href = page.getByRole("textbox", { name: "Leads to" });
  await page.getByRole("textbox", { name: "Text" }).last().fill("Eid");
  await saveChanges(page);
  await expect(
    page.getByText("Choose a page or write an address that starts with /."),
  ).toBeVisible();
  await href.last().fill("/nowhere");
  await saveChanges(page);
  await expect(page.getByText(/leads to a page that doesn't/)).toBeVisible();
  await href.last().fill("/c/men");
  await saveChanges(page);
  await expect(page.getByRole("textbox", { name: "Text" })).toHaveCount(2);
  await page.getByRole("button", { name: "Back to the last version" }).click();
  await confirm(page, "Back to the last version");
  await expect(page.getByRole("textbox", { name: "Text" })).toHaveCount(1);
});

test("an own page: hidden, shown, copied, in the bin", async ({ page }) => {
  await openPart(page, "/content");
  await expectNoAxe(page);
  await page.getByRole("button", { name: "Add page" }).click();
  const dialog = page.getByRole("dialog");
  await dialog.getByLabel("Title").fill("Eid offer");
  await dialog.getByRole("button", { name: "Create" }).click();
  await page.waitForURL(/pages\/eid-offer/);
  const shop = new URL("/eid-offer", page.url()).toString();
  const open = page.getByRole("link", { name: "Open in the shop" });
  expect((await page.request.get(shop)).status()).toBe(404);
  await expect(open).toHaveCount(0);
  await tick(page.getByRole("checkbox", { name: "Shown in the shop" }));
  await saveChanges(page);
  await expectSaved(page);
  await expect(open).toBeVisible();
  const found = await page.request.get(shop);
  expect(found.status()).toBe(200);
  expect(await found.text()).toContain("<h1");

  await page.goto(page.url().replace(/content.*/, "content"));
  await page.getByRole("button", { name: "More for Eid offer" }).click();
  await page.getByRole("menuitem", { name: "Delete" }).click();
  await expect(page.getByRole("link", { name: "Eid offer" })).toHaveCount(0);
  await expect(
    page.getByRole("button", { name: "More for About us" }),
  ).toHaveCount(0);
});

test("a new size guide; one in use stays", async ({ page }) => {
  await openPart(page, "/content");
  await page.getByRole("button", { name: "More for Men's shirts" }).click();
  await page.getByRole("menuitem", { name: "Delete" }).click();
  await expect(
    page.getByRole("alert").filter({ hasText: "it is still in use" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Add size guide" }).click();
  const dialog = page.getByRole("dialog");
  await dialog.getByLabel("Name").fill("Slim shirts");
  await dialog.getByRole("button", { name: "Start from" }).click();
  await page.getByRole("option", { name: "Men's shirts" }).click();
  await dialog.getByRole("button", { name: "Create" }).click();
  await page.waitForURL(/size-guides\/guide-/);
  await tick(page.getByRole("checkbox", { name: "Men / Shirts" }));
  await saveChanges(page);
  await expectSaved(page);
});

test("put a product in front of its category", async ({ page }) => {
  await openPart(page, "/products/arrange?category=men/shirts");
  await expectNoAxe(page);
  await page.getByRole("searchbox").last().fill("linen");
  await page.getByRole("button", { name: /Add.*Linen shirt/ }).click();
  await saveChanges(page);
  await expectSaved(page);
  await page.reload();
  await expect(
    page.getByRole("button", { name: "Take Linen shirt out" }),
  ).toBeVisible();
});
