import { expect, test } from "@playwright/test";

import { choose } from "../helpers/admin-editor-e2e";
import {
  confirm,
  expectNoAxe,
  expectSaved,
  openPart,
  shown,
} from "../helpers/admin-parts-e2e";

// Buying and counting (plan 25 M).
test("buy polos, receive them, and see them in stock", async ({ page }) => {
  await openPart(page, "/purchases/new");
  await page.getByRole("button", { name: "Create" }).click();
  await expect(page.getByText("Choose a supplier.")).toBeVisible();
  await choose(page, "Supplier", "Mirpur Knit");
  await page.getByLabel("Add a product").fill("polo");
  await page.getByRole("button", { name: "Add Cotton polo" }).click();
  await page.getByRole("button", { name: "Add all sizes" }).click();
  await page
    .getByRole("button", { name: "Remove Cotton polo, White · M" })
    .click();
  await page.getByLabel("Pieces of Cotton polo, White · L").fill("20");
  await page.getByLabel("Cost per piece of Cotton polo, White · L").fill("500");
  await page.getByLabel("Transport and other costs").fill("400");
  await expect(page.getByText("Total: ৳10,400 for 20 pieces")).toBeVisible();
  await expectNoAxe(page);
  await page.getByRole("button", { name: "Create" }).click();
  await page.waitForURL(/purchases\/purchase-/);

  await page.getByRole("button", { name: "Receive goods" }).click();
  await expect(
    page.getByText("This adds 20 pieces to the stock"),
  ).toBeVisible();
  await confirm(page, "Receive goods");
  await expect(page.getByText(/^Received on .* by Test Owner/)).toBeVisible();
  await expect(page.getByRole("button", { name: "Receive goods" })).toHaveCount(
    0,
  );

  await page.goto(
    page.url().replace(/purchases.*/, "stock/history?reason=purchase"),
  );
  await expect(shown(page.getByText("+20")).first()).toBeVisible();
  await expectNoAxe(page);
  await page.goto(page.url().replace(/stock.*/, "products/cotton-polo"));
  const cost = page.getByRole("region", { name: "Cost and profit" });
  await expect(cost).toContainText("৳520");
  await expect(cost).toContainText("57%");
});

test("count a shelf and correct the difference", async ({ page }) => {
  await openPart(page, "/stock/count");
  await page.getByLabel("Add a product").fill("linen");
  await page.getByRole("button", { name: "Add Linen shirt" }).click();
  await page
    .getByRole("button", { name: "Add Linen shirt, White · L" })
    .click();
  await page.getByLabel("Counted pieces of Linen shirt, White · L").fill("3");
  await expect(page.getByText("Difference: -1")).toBeVisible();
  await expect(page.getByText("Counted: 1. Different: 1.")).toBeVisible();
  await expectNoAxe(page);
  await page.getByRole("button", { name: "Save count" }).click();
  await expect(
    page.getByText(/^Stock count saved. Items corrected: 1/),
  ).toBeVisible();
});

test("suppliers, and profit only for the owner", async ({ page }) => {
  await openPart(page, "/suppliers");
  await expectNoAxe(page);
  await shown(page.getByRole("link", { name: "Islampur Fabrics" })).click();
  await page.waitForURL(/suppliers\/sup-1/);
  await page.getByLabel("Note", { exact: true }).fill("Closed on Fridays");
  await page.getByRole("button", { name: "Save changes" }).click();
  await expectSaved(page);
  await expectNoAxe(page);
  await page.goto(
    page.url().replace(/suppliers.*/, "reports?kind=profit-by-day"),
  );
  await expect(shown(page.getByText("-৳840")).first()).toBeVisible();
  for (const column of ["Refunds", "Cost of returned goods"])
    await expect(
      shown(page.getByRole("columnheader", { name: column })),
    ).toBeVisible();
});
