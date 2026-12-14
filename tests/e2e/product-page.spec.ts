import { expect, test } from "@playwright/test";

import { animationsSettled } from "../helpers/animations";

// Product page (M4): URL choice, gallery per colour, info panels, JSON-LD, real 404.
const PRODUCT = "/en/p/oxford-shirt";
const gallery = "section[aria-label='Product images'] img";

test("static HTML has the name, price, photo and Product JSON-LD", async ({
  request,
}) => {
  const html = await (await request.get(PRODUCT)).text();
  expect(html).toContain("Oxford shirt");
  expect(html).toContain("shirt-white-front");
  const blocks = [
    ...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g),
  ].map((match) => JSON.parse(match[1] ?? "{}"));
  const product = blocks.find((block) => block["@type"] === "Product");
  expect(product.offers).toMatchObject({
    price: "1890.00",
    priceCurrency: "BDT",
    availability: "https://schema.org/InStock",
  });
  expect(blocks.some((b) => b["@type"] === "BreadcrumbList")).toBe(true);
});

test("a colour swaps the photos and clears the size; refresh restores it", async ({
  page,
}) => {
  await page.goto(`${PRODUCT}?colour=sky&size=M`, { waitUntil: "networkidle" });
  await expect(page.locator(gallery).first()).toHaveAttribute("src", /sky/);
  await expect(page.getByRole("radio", { name: /^M/ })).toBeChecked();

  // The radio itself is visually hidden; shoppers click its swatch.
  await page.locator("label", { hasText: "Navy" }).click();
  await expect(page).toHaveURL(/\?colour=navy$/);
  await expect(page.locator(gallery)).toHaveCount(2);
  await expect(page.locator(gallery).first()).toHaveAttribute("src", /navy/);

  await page
    .getByRole("radiogroup", { name: "Select size" })
    .locator("label", { hasText: /^L/ })
    .click();
  await expect(page).toHaveURL(/colour=navy&size=L$/);
  await page.reload();
  await expect(page.getByRole("radio", { name: /^L/ })).toBeChecked();
  await expect(page.getByRole("button", { name: "Add to bag" })).toBeDisabled();
});

test("size guide opens from both places, Esc closes and returns focus", async ({
  page,
}) => {
  await page.goto(PRODUCT, { waitUntil: "networkidle" });
  const triggers = page.getByRole("button", { name: "Size guide" });
  await expect(triggers).toHaveCount(2);
  for (const index of [0, 1]) {
    await triggers.nth(index).click();
    const panel = page.getByRole("dialog", { name: "Size guide" });
    await expect(panel.getByRole("table")).toBeVisible();
    await panel.getByRole("radio", { name: "S", exact: true }).focus();
    await page.keyboard.press("ArrowRight");
    await expect(panel.getByRole("radio", { name: "M" })).toBeChecked();
    const row = panel.getByRole("row", { name: /Chest width/ });
    await expect(row.getByRole("cell")).toHaveText(["54", "21.5"]);
    await animationsSettled(panel);
    await page.keyboard.press("Escape");
    await expect(panel).toBeHidden();
    await expect(triggers.nth(index)).toBeFocused();
  }
});

test("unknown products are a real 404 in both languages", async ({
  request,
}) => {
  for (const path of ["/en/p/no-such", "/bn/p/no-such", "/en/p/Bad%20Slug"]) {
    const response = await request.get(path);
    expect(response.status()).toBe(404);
    expect(await response.text()).toMatch(/name="robots" content="noindex/);
  }
});

test("no sideways overflow at 360 px", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto(PRODUCT, { waitUntil: "networkidle" });
  const width = await page.evaluate(() => document.documentElement.scrollWidth);
  expect(width).toBeLessThanOrEqual(360);
});
