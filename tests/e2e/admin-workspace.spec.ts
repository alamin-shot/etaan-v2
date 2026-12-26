import { expect, test } from "@playwright/test";

import { expectNoAxe, openPart, shown, tick } from "../helpers/admin-parts-e2e";

// Everyday helpers of the whole console (plan 26 A, D).
test("quick view, shortcuts and New", async ({ page }) => {
  await openPart(page, "/orders");
  await page.getByRole("button", { name: "Quick view of ET-10000001" }).click();
  const panel = page.getByRole("dialog", { name: "Order" });
  await expect(panel.getByText("ET-10000001", { exact: true })).toBeVisible();
  await expectNoAxe(page);
  await page.keyboard.press("j");
  await expect(panel.getByText("ET-10000002", { exact: true })).toBeVisible();
  await page.goBack();
  await expect(panel).toBeHidden();

  await page.keyboard.press("/");
  await expect(page.getByRole("searchbox").first()).toBeFocused();
  await page.keyboard.press("Tab");
  await page.keyboard.press("?");
  const help = page.getByRole("dialog", { name: "Keyboard shortcuts" });
  await expect(help).toBeVisible();
  await tick(help.getByRole("switch", { name: "Use shortcuts" }));
  await help.getByRole("button", { name: "Close" }).click();
  await page.keyboard.press("?");
  await expect(help).toBeHidden();

  await page.getByRole("button", { name: "New", exact: true }).click();
  await page.getByRole("menuitem", { name: "Expense" }).click();
  await expect(page.getByRole("dialog").getByLabel("Amount")).toBeVisible();
});

test("favourites and the menu are the account's own", async ({ page }) => {
  await openPart(page, "/products?q=polo", "support");
  await page.getByRole("button", { name: "Add to favourites" }).click();
  const dialog = page.getByRole("dialog");
  await dialog.getByLabel("Name in the menu").fill("Polos");
  await dialog.getByRole("button", { name: "Add", exact: true }).click();
  const mine = page.getByRole("list", { name: "Favourites" });
  await expect(mine.getByRole("link", { name: "Polos" })).toBeVisible();
  await page.getByRole("button", { name: "Arrange menu" }).click();
  await expectNoAxe(page);
  await tick(dialog.getByRole("checkbox", { name: "Returns" }));
  await dialog.getByRole("button", { name: "Save" }).click();
  const menu = page.getByRole("navigation", { name: "Main navigation" });
  await expect(shown(menu.getByRole("link", { name: "Returns" }))).toHaveCount(
    0,
  );
  await page.getByRole("button", { name: "Remove from favourites" }).click();
  await expect(mine).toHaveCount(0);
});

test("typing in an editor comes back after a reload", async ({ page }) => {
  await openPart(page, "/discounts/new");
  await page.getByLabel("Code").fill("DRAFT15");
  await page.waitForTimeout(900);
  await page.reload();
  await page.getByRole("button", { name: "Bring them back" }).click();
  await expect(page.getByLabel("Code")).toHaveValue("DRAFT15");
  await page.getByRole("button", { name: "Discard" }).first().click();
});
