import { expect, test } from "@playwright/test";

import {
  confirm,
  expectNoAxe,
  openPart,
  shown,
  tick,
} from "../helpers/admin-parts-e2e";

// The same tools in every list, the bin and "Undo" (plan 26 A, B).
test("switch off, delete, undo and restore a supplier", async ({ page }) => {
  await openPart(page, "/suppliers?q=Tools");
  await page.goto(page.url().replace(/suppliers.*/, "suppliers/new"));
  await page.getByRole("textbox", { name: "Name" }).fill("Tools Textile");
  await page.getByLabel("Phone").fill("01711000039");
  await page.getByRole("button", { name: "Create" }).click();
  await page.waitForURL(/suppliers\/sup-/);
  await page.goto(page.url().replace(/suppliers.*/, "suppliers?q=Tools"));
  const row = page.getByRole("row").filter({ hasText: "Tools Textile" });
  const menu = async (item: string) => {
    await row.getByRole("button", { name: "More for Tools Textile" }).click();
    await page.getByRole("menuitem", { name: item }).click();
  };
  await menu("Switch off");
  await expect(page.getByText("Tools Textile is switched off.")).toBeVisible();
  await expectNoAxe(page);
  await menu("Switch on");
  await menu("Delete");
  await expect(row).toHaveCount(0);
  await page.getByRole("button", { name: "Undo" }).last().click();
  await expect(row).toBeVisible();
  await menu("Delete");
  await expect(row).toHaveCount(0);

  await page.goto(page.url().replace(/suppliers.*/, "bin?kind=suppliers"));
  await expect(shown(page.getByText("in 30 days")).first()).toBeVisible();
  await expectNoAxe(page);
  await shown(
    page.getByRole("button", { name: "Restore Tools Textile" }),
  ).click();
  await expect(page.getByText("Tools Textile is back.")).toBeVisible();
});

test("something in use stays, and the reason names where", async ({ page }) => {
  await openPart(page, "/products");
  await tick(page.getByRole("checkbox", { name: "Select Linen shirt" }));
  await page
    .getByRole("region", { name: "Bulk actions" })
    .getByRole("button", { name: "Delete" })
    .click();
  await confirm(page, "Delete");
  const alert = page.getByRole("alert").filter({ hasText: "Linen shirt" });
  await expect(alert).toContainText("open orders contain it");
  await expect(
    alert.getByRole("link", { name: "ET-10000004" }),
  ).toHaveAttribute("href", "/admin/orders/ord_4");
});

test("sort, hide a column, choose rows, save the view, CSV", async ({
  page,
}) => {
  await openPart(page, "/discounts");
  await page.getByRole("link", { name: "Sort by Code" }).click();
  await expect(page).toHaveURL(/sort=code/);
  await expect(
    page.getByRole("columnheader", { name: "Code" }),
  ).toHaveAttribute("aria-sort", "ascending");
  await page.getByRole("button", { name: "Columns" }).click();
  const dialog = page.getByRole("dialog");
  await tick(dialog.getByRole("checkbox", { name: "Used" }));
  await dialog.getByRole("button", { name: "Save" }).click();
  await expect(page.getByRole("columnheader", { name: "Used" })).toHaveCount(0);
  await page.getByRole("button", { name: "Save this view" }).click();
  await dialog.getByLabel("Name").fill("By code");
  await dialog.getByRole("button", { name: "Save" }).click();
  await expect(
    page.getByRole("link", { name: "By code", exact: true }),
  ).toHaveAttribute("aria-current", "page");
  const file = await page.request.get(
    new URL("/admin/export/discounts", page.url()).toString(),
  );
  expect(file.headers()["content-type"]).toContain("text/csv");
  expect(await file.text()).toContain("WELCOME10");
});
