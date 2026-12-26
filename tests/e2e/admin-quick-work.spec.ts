import { expect, test } from "@playwright/test";

import { confirm, expectNoAxe, openPart } from "../helpers/admin-parts-e2e";

// Fewer clicks (plan 26 D): add inside a form, one after the other, straight to the next order.
test("a new supplier without leaving the purchase", async ({ page }) => {
  await openPart(page, "/purchases/new");
  await page.getByLabel("Note").fill("Winter cloth");
  await page.getByRole("button", { name: "New supplier" }).click();
  const dialog = page.getByRole("dialog", { name: "New supplier" });
  await dialog.getByRole("button", { name: "Add", exact: true }).click();
  await expect(dialog.getByText(/Enter a name/)).toBeVisible();
  await expectNoAxe(page);
  await dialog.getByLabel("Name").fill("Savar Textiles");
  await dialog.getByRole("button", { name: "Add", exact: true }).click();
  await expect(dialog).toHaveCount(0);
  await expect(
    page.getByRole("button", { name: /^Supplier/ }).first(),
  ).toContainText("Savar Textiles");
  await expect(page.getByLabel("Note")).toHaveValue("Winter cloth");
});

test("a new category and colour inside the product", async ({ page }) => {
  await openPart(page, "/products/new");
  await page.getByRole("button", { name: "New category" }).click();
  const dialog = page.getByRole("dialog");
  await dialog.getByLabel("Name").fill("Vests");
  await dialog.getByRole("button", { name: "Group" }).click();
  await page.getByRole("option", { name: "Men" }).click();
  await dialog.getByRole("button", { name: "Sizes" }).click();
  await page.getByRole("option", { name: "alpha" }).click();
  await dialog.getByRole("button", { name: "Add", exact: true }).click();
  await expect(
    page.getByRole("button", { name: /^Category/ }).first(),
  ).toContainText("Vests");
  await page.getByRole("tab", { name: /Variants/ }).click();
  await page.getByRole("button", { name: "New colour" }).click();
  await dialog.getByLabel("Name").fill("Petrol");
  await dialog.getByRole("button", { name: "Add", exact: true }).click();
  await expect(
    page.getByRole("button", { name: /Petrol/ }).first(),
  ).toBeVisible();
});

test("two repeating expenses in a row, then one deleted", async ({ page }) => {
  await openPart(page, "/expenses");
  await page.getByRole("link", { name: "Repeating" }).click();
  await page.getByRole("button", { name: "Add repeating expense" }).click();
  const dialog = page.getByRole("dialog");
  for (const note of ["Shop rent", "Store rent"]) {
    await dialog.getByRole("button", { name: "Kind", exact: true }).click();
    await page.getByRole("option", { name: "Packing" }).click();
    await dialog.getByLabel("Amount").fill("20000");
    await dialog.getByLabel("Note").fill(note);
    await dialog.getByRole("button", { name: "Save and add another" }).click();
    await expect(dialog.getByLabel("Note")).toHaveValue("");
  }
  await page.keyboard.press("Escape");
  await expectNoAxe(page);
  const row = page.getByRole("row", { name: /Store rent/ });
  await row.getByRole("button", { name: "Delete" }).click();
  await confirm(page, "Delete");
  await expect(row).toHaveCount(0);
  await expect(page.getByRole("row", { name: /Shop rent/ })).toBeVisible();
});

test("from one order straight to the next one to confirm", async ({ page }) => {
  await openPart(page, "/orders/ord_2");
  const next = page.getByRole("link", { name: /Next to confirm/ });
  const href = await next.getAttribute("href");
  expect(href).toMatch(/^\/admin\/orders\/(?!ord_2$)/);
  await next.click();
  await page.waitForURL((url) => url.pathname === href);
});
