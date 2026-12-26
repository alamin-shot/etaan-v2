import { expect, test } from "@playwright/test";

import { expectNoAxe, openPart, shown, tick } from "../helpers/admin-parts-e2e";

// Many products at once and edits in the list itself (plan 26 D).
test("prices up 10%: every new price first, then back again", async ({
  page,
}) => {
  await openPart(page, "/products?q=plain");
  const price = page.getByRole("button", { name: "Change price of Plain tee" });
  await expect(price.first()).toContainText("500");
  await tick(page.getByRole("checkbox", { name: "Plain tee" }).first());
  await page.getByRole("button", { name: "Change many" }).click();
  const dialog = page.getByRole("dialog");
  await dialog.getByRole("button", { name: "Show the changes" }).click();
  await expect(dialog.getByText("Choose what changes.")).toBeVisible();
  await dialog.getByRole("button", { name: "What changes" }).click();
  await page.getByRole("option", { name: "Prices up or down" }).click();
  await dialog.getByLabel("Percent", { exact: true }).last().fill("10");
  await dialog.getByLabel("Reason").fill("New season");
  await expectNoAxe(page);
  await dialog.getByRole("button", { name: "Show the changes" }).click();
  await expect(dialog.getByRole("table")).toContainText("550");
  await dialog.getByRole("button", { name: "Change 1 products" }).click();
  await expect(price.first()).toContainText("550");

  await page.goto(page.url().replace(/products.*/, "products/changes"));
  await expect(shown(page.getByText("Prices up 10%")).first()).toBeVisible();
  await expectNoAxe(page);
  await shown(page.getByRole("button", { name: "Change back: Prices up 10%" }))
    .first()
    .click();
  await expect(page.getByText(/as they were before/)).toBeVisible();
});

test("a price is changed in the list itself", async ({ page }) => {
  await openPart(page, "/products?q=rib");
  const price = page
    .getByRole("button", { name: "Change price of Rib tank" })
    .first();
  await price.click();
  const dialog = page.getByRole("dialog", { name: "Quick edit: Rib tank" });
  await dialog.getByLabel("Price", { exact: true }).fill("450");
  await dialog.getByLabel("Old price").fill("300");
  await dialog.getByRole("button", { name: "Save" }).click();
  await expect(dialog.getByText(/must be higher/)).toBeVisible();
  await dialog.getByLabel("Old price").fill("");
  await dialog.getByRole("button", { name: "Save" }).click();
  await expect(dialog).toHaveCount(0);
  await expect(price).toContainText("450");
});
