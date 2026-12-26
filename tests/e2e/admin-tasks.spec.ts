import { expect, test } from "@playwright/test";

import { expectNoAxe, openPart } from "../helpers/admin-parts-e2e";

// Tasks between staff (plan 26 E).
test("add a task on an order, tick it off, find it under Done", async ({
  page,
}) => {
  await openPart(page, "/orders/ord_2");
  const panel = page.getByRole("region", { name: "Tasks" });
  await panel.getByRole("button", { name: "Add task" }).click();
  const dialog = page.getByRole("dialog");
  await dialog.getByRole("button", { name: "Save", exact: true }).click();
  await expect(dialog.getByText("Write 1 to 200 characters.")).toBeVisible();
  await dialog.getByLabel("What").fill("Send a photo of the fabric");
  await dialog.getByRole("button", { name: "Save", exact: true }).click();
  await expect(panel.getByText("Send a photo of the fabric")).toBeVisible();

  await page.goto(page.url().replace(/orders.*/, "tasks"));
  await expectNoAxe(page);
  const row = page.getByRole("row", { name: /Send a photo/ });
  await expect(row.getByRole("link", { name: /^ET-/ })).toBeVisible();
  await row.getByRole("button", { name: /^Done/ }).click();
  await expect(row).toHaveCount(0);
  await page.getByRole("link", { name: "Done", exact: true }).click();
  await expect(row.getByRole("button", { name: /^Open again/ })).toBeVisible();
});

test("a late task is marked and rings the bell", async ({ page }) => {
  await openPart(page, "/tasks");
  await expect(
    page.getByRole("row", { name: /Order more boxes/ }).getByText("Late"),
  ).toBeVisible();
  await page.getByRole("button", { name: /^Notifications/ }).click();
  await expect(page.getByText("Task: Order more boxes")).toBeVisible();
});
