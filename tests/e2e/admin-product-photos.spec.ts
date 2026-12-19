import { expect, test } from "@playwright/test";
import sharp from "sharp";

import { choose, openAs, tab } from "../helpers/admin-editor-e2e";
import { ADMIN_DATA_URL } from "../helpers/e2e-servers";
import { prerenderErrors } from "../helpers/server-log";

// Product photos (L1, D-264) on the isolated admin-data server: a big PNG is shrunk in the
// browser, uploaded, given alt text, and the published product shows it in the shop; the rest
// of the shop keeps answering 200 (D-265). A product added after the build gets no prerender error
// logged, and a new web address sends the old one on at once (plan 19).
test.use({ baseURL: ADMIN_DATA_URL });

const bigPng = () =>
  sharp({
    create: { width: 3000, height: 3750, channels: 3, background: "#4a6fa5" },
  })
    .png()
    .toBuffer();

test("upload a photo per colour, then publish; the shop shows it", async ({
  page,
  baseURL,
}) => {
  await openAs(page, baseURL, "/products/new");
  const text = (name: string) =>
    page.getByRole("textbox", { name, exact: true });
  await text("Name").fill("E2E photo shirt");
  await text("Web address").fill("e2e-photo-shirt");
  await text("Description").fill("Made by the photo test.");
  await choose(page, "Category", "Men · Shirts");
  await choose(page, "Type", "Shirt");
  await choose(page, "Status", "Active");
  await tab(page, "Variants");
  await choose(page, "Add colour", "White");
  const size = page.getByRole("checkbox", { name: "M", exact: true });
  await expect(async () => {
    if (!(await size.isChecked())) {
      await size.focus();
      await page.keyboard.press("Space");
    }
    await expect(size).toBeChecked({ timeout: 1_000 });
  }).toPass();
  await text("Price").fill("1500");

  await page.getByRole("button", { name: "Create product" }).click();
  await expect(
    page.getByText(
      "Add at least one photo for every colour before publishing.",
    ),
  ).toBeVisible();

  await page.getByLabel("Add White photos").setInputFiles({
    name: "shirt.png",
    mimeType: "image/png",
    buffer: await bigPng(),
  });
  const alt = page.getByRole("textbox", { name: "Alt text" });
  await expect(alt).toBeVisible({ timeout: 20_000 });
  await expect(page.getByText("Main photo", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Create product" }).click();
  await expect(page.getByText("Describe this photo.")).toBeVisible();
  await alt.fill("White linen shirt, front");
  await page.getByRole("button", { name: "Create product" }).click();
  await expect(page).toHaveURL(/\/products\/prd_[a-z0-9]+/);
  const editor = page.url();

  // Regression (D-265): publishing must not break other shop pages (it once made all 500).
  for (const path of [
    "/",
    "/c/men/shirts",
    "/p/shirt-dress",
    "/p/e2e-photo-shirt",
  ]) {
    const res = await page.request.get(`${baseURL}${path}`);
    expect(res.status(), path).toBe(200);
  }
  await page.goto(`${baseURL}/p/e2e-photo-shirt`);
  const photo = page
    .getByRole("img", { name: "White linen shirt, front" })
    .first();
  await expect(photo).toBeVisible();
  expect(await photo.getAttribute("src")).toContain("%2Fapi%2Fmedia%2Fmed_");
  expect(prerenderErrors()).toEqual([]);

  await page.goto(editor);
  const address = page.getByRole("textbox", { name: "Web address" });
  await expect(address).toHaveValue("e2e-photo-shirt");
  await address.fill("e2e-photo-shirt-2");
  await page.getByRole("button", { name: "Save changes" }).click();
  await expect(page.getByText("Changes saved.")).toBeVisible();
  const old = await page.request.get(`${baseURL}/p/e2e-photo-shirt`, {
    maxRedirects: 0,
  });
  expect(old.status()).toBe(308);
  expect(old.headers().location).toContain("/p/e2e-photo-shirt-2");
});
