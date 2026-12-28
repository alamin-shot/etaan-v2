import { expect, test } from "@playwright/test";

import { expectNoAxe, openPart, shown, tick } from "../helpers/admin-parts-e2e";

const NUMBERS = ["ET-10000006", "ET-10000007"];

// Several orders in one step (plan 25 J): confirm, pack, ship with one courier.
test("confirm, pack and ship two orders at once", async ({ page }) => {
  await openPart(page, "/orders");
  const table = page.getByRole("table");
  const tickBoth = async () => {
    for (const number of NUMBERS) {
      const row = table.getByRole("row").filter({ hasText: number });
      const box = row.getByRole("checkbox");
      if (!(await box.isChecked())) await tick(box);
    }
  };
  for (const [step, status] of [
    ["Confirm orders", "Confirmed"],
    ["Mark as packed", "Packed"],
  ] as const) {
    await tickBoth();
    await page.getByRole("button", { name: step }).click();
    await expect(shown(page.getByText("Orders changed: 2."))).toBeVisible();
    for (const number of NUMBERS) {
      const row = table.getByRole("row").filter({ hasText: number });
      await expect(row).toContainText(status);
      await expect(row.getByRole("checkbox")).not.toBeChecked();
    }
  }
  await tickBoth();
  await page.getByRole("button", { name: "Ship orders" }).click();
  const dialog = page.getByRole("dialog", { name: "Ship 2 orders" });
  await expect(dialog).toBeVisible();
  await expectNoAxe(page);
  await dialog.getByRole("button", { name: "Courier", exact: true }).click();
  await page.getByRole("option", { name: "Pathao" }).click();
  for (const number of NUMBERS) {
    await dialog
      .getByLabel(`Tracking number of ${number}`)
      .fill(`PTH-${number}`);
  }
  await dialog.getByRole("button", { name: "Ship orders" }).click();
  await expect(dialog).toHaveCount(0);
  await expect(shown(page.getByText("Orders changed: 2."))).toBeVisible();
  await expect(
    table.getByRole("row").filter({ hasText: NUMBERS[0] }),
  ).toContainText("Shipped");
});
