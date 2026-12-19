import { expect, test } from "@playwright/test";
import type { Page } from "@playwright/test";

import { adminUrl, staffSignIn } from "../helpers/admin-e2e";
import { openAs, tab } from "../helpers/admin-editor-e2e";
import { ADMIN_DATA_URL } from "../helpers/e2e-servers";

// Stock per SKU (L2, D-267) on the isolated admin-data server: set stock in the Variants grid,
// and the product page shows "Only 2 left" and a sold-out size. Seed product prd_008
// (Brown first) starts sold out: every size at 0.
test.use({ baseURL: ADMIN_DATA_URL });

const cell = (page: Page, colour: string, size: string) =>
  page.getByRole("textbox", { name: `Stock for ${colour}, size ${size}` });

const save = async (page: Page) => {
  await page.getByRole("button", { name: "Save changes" }).click();
  await expect(page.getByText("Changes saved.")).toBeVisible();
};

test("set stock per SKU; the shop shows a low count and a sold-out size", async ({
  page,
  baseURL,
}) => {
  await openAs(page, baseURL, "/products/prd_008?tab=variants");
  await cell(page, "Brown", "M").fill("2");
  await cell(page, "Brown", "L").fill("0");
  await save(page);

  await page.goto(`${baseURL}/p/corduroy-overshirt`);
  // The click is lost if it lands before the page is interactive: retry until checked.
  const size = page.getByRole("radio", { name: "M", exact: true });
  await expect(async () => {
    await size.focus();
    await page.keyboard.press("Space");
    await expect(size).toBeChecked({ timeout: 1_000 });
  }).toPass();
  await expect(page.getByRole("status").getByText("Only 2 left")).toBeVisible();
  await expect(
    page.getByRole("radio", { name: /^L\s*,\s*sold out$/ }),
  ).toBeVisible();
});

test("an order manager may change stock only", async ({ page, baseURL }) => {
  await page.goto(adminUrl(baseURL, "/"));
  await staffSignIn(page, "orders@staff.test");
  await page.goto(adminUrl(baseURL, "/products/prd_008"));
  await expect(
    page.getByText("You can change this product's stock on the Variants tab."),
  ).toBeVisible();
  await expect(page.getByRole("textbox", { name: "Name" })).toBeDisabled();
  await tab(page, "Variants");
  await cell(page, "Brown", "XL").fill("40");
  await save(page);
  await page.reload();
  await tab(page, "Variants");
  await expect(cell(page, "Brown", "XL")).toHaveValue("40");
});
