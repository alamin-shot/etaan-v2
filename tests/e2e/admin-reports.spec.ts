import { readFile } from "node:fs/promises";

import { expect, test } from "@playwright/test";

import { expectNoAxe, openPart } from "../helpers/admin-parts-e2e";

// Reports (plan 24 I): the address holds the report and its days; the file has plain numbers.
test("reports by day and by courier, and the file", async ({ page }) => {
  await openPart(page, "/reports?from=2026-12-01&to=2026-12-22");
  await expect(
    page.getByText("December 1, 2026 to December 22, 2026"),
  ).toBeVisible();
  const table = page.getByRole("table");
  await expect(table.getByRole("row").nth(1)).toContainText("Total");
  await expect(table.getByRole("row").nth(1)).toContainText("৳8,100");
  await expectNoAxe(page);

  await page.getByRole("link", { name: "Couriers" }).click();
  await expect(page).toHaveURL(/kind=couriers.*from=2026-12-01/);
  await expect(table.getByRole("row").last()).toContainText("Pathao");
  await expect(table.getByRole("row").last()).toContainText("1 (10%)");

  await page.getByRole("link", { name: "By product", exact: true }).click();
  await expect(table).toContainText("Linen shirt");
  const [file] = await Promise.all([
    page.waitForEvent("download"),
    page.getByRole("link", { name: "Download CSV" }).click(),
  ]);
  expect(file.suggestedFilename()).toBe(
    "sales-by-product-2026-12-01-2026-12-22.csv",
  );
  const csv = await readFile(await file.path(), "utf8");
  expect(csv).toContain("key,name,items,sales_taka");
  // A name that starts like a formula can't run in a spreadsheet.
  expect(csv).toContain("linen-shirt,'=Linen shirt,5,7500");
  await page.getByRole("link", { name: "By district" }).click();
  await expect(page.getByText("Nothing in these days.")).toBeVisible();
});
