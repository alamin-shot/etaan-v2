import { expect, test } from "@playwright/test";

import { adminUrl } from "../helpers/admin-e2e";
import { createProduct, openAs } from "../helpers/admin-editor-e2e";
import { ADMIN_DATA_URL } from "../helpers/e2e-servers";

// The product editor (A2 batch 4, D-262) on the isolated admin-data server. Serial: one product.
test.use({ baseURL: ADMIN_DATA_URL });
test.describe.configure({ mode: "serial" });

let editor = "";

test.describe("admin product editor", () => {
  test("create a product, then edit and save it", async ({ page, baseURL }) => {
    await openAs(page, baseURL, "/products/new");
    editor = await createProduct(page, "E2E linen shirt", "e2e-linen-shirt");
    const name = page.getByRole("textbox", { name: "Name", exact: true });
    await expect(name).toHaveValue("E2E linen shirt");
    const save = page.getByRole("button", { name: "Save changes" });
    await expect(save).toHaveCount(0);
    await name.fill("Never mind");
    await expect(page.getByText("Unsaved changes")).toBeVisible();
    await page.getByRole("button", { name: "Discard" }).click();
    await expect(name).toHaveValue("E2E linen shirt");
    await expect(save).toHaveCount(0);
    await name.fill("E2E linen shirt v2");
    await page.getByRole("button", { name: "Save changes" }).click();
    await expect(page.getByText("Changes saved.")).toBeVisible();
    await page.reload();
    await expect(name).toHaveValue("E2E linen shirt v2");
  });

  test("leaving with unsaved changes asks first", async ({ page, baseURL }) => {
    await openAs(page, baseURL, editor);
    await page
      .getByRole("textbox", { name: "Name", exact: true })
      .fill("Not saved");
    await page.getByRole("link", { name: "All products" }).click();
    const dialog = page.getByRole("dialog", { name: "Leave without saving?" });
    await dialog.getByRole("button", { name: "Stay" }).click();
    await expect(page).toHaveURL(adminUrl(baseURL, editor));
    await page.goBack();
    await dialog.getByRole("button", { name: "Stay" }).click();
    await expect(page).toHaveURL(adminUrl(baseURL, editor));
    await page.getByRole("link", { name: "All products" }).click();
    await dialog.getByRole("button", { name: "Leave" }).click();
    await expect(page).toHaveURL(/\/products$/);
  });

  test("a save from an older copy shows the stale message", async ({
    page,
    baseURL,
  }) => {
    await openAs(page, baseURL, editor);
    const other = await page.context().newPage();
    await other.goto(adminUrl(baseURL, editor));
    await other
      .getByRole("textbox", { name: "Name", exact: true })
      .fill("Saved elsewhere");
    await other.getByRole("button", { name: "Save changes" }).click();
    await expect(other.getByText("Changes saved.")).toBeVisible();
    await page
      .getByRole("textbox", { name: "Name", exact: true })
      .fill("Saved here");
    await page.getByRole("button", { name: "Save changes" }).click();
    await expect(page.getByText(/changed by someone else/)).toBeVisible();
  });

  test("duplicate opens the copy; a never-published draft can be deleted", async ({
    page,
    baseURL,
  }) => {
    await openAs(page, baseURL, editor);
    await page.getByRole("button", { name: "Duplicate" }).click();
    await expect(page).not.toHaveURL(adminUrl(baseURL, editor));
    await expect(
      page.getByRole("textbox", { name: "Web address", exact: true }),
    ).toHaveValue("e2e-linen-shirt-copy");
    await page.getByRole("button", { name: "Delete" }).click();
    const dialog = page.getByRole("dialog", { name: "Delete this draft?" });
    await dialog.getByRole("button", { name: "Delete" }).click();
    await expect(page).toHaveURL(/\/products$/);
  });
});
