import { expect, test } from "@playwright/test";

// Content pages and the size guide page (D-140, D-169 A-2, D-221).
for (const [path, heading] of [
  ["/en/about", "About us"],
  ["/bn/returns-policy", "রিটার্ন ও এক্সচেঞ্জ"],
  ["/en/size-guide", "Size guide"],
] as const) {
  test(`${path}: heading, breadcrumb data and canonical`, async ({ page }) => {
    const response = await page.goto(path, { waitUntil: "networkidle" });
    expect(response?.status()).toBe(200);
    await expect(
      page.getByRole("heading", { level: 1, name: heading }),
    ).toBeVisible();
    const canonical = page.locator('link[rel="canonical"]');
    await expect(canonical).toHaveAttribute("href", new RegExp(`${path}$`));
    const data = page.locator('main script[type="application/ld+json"]');
    expect(await data.first().textContent()).toContain("BreadcrumbList");
  });
}

test("FAQ: answers are open, links jump to them, FAQPage data", async ({
  page,
}) => {
  await page.goto("/en/faq", { waitUntil: "networkidle" });
  await expect(page.getByText(/Sample answer/).first()).toBeVisible();
  await page
    .getByRole("navigation", { name: "On this page" })
    .getByRole("link", { name: "Sample question 2?" })
    .click();
  await expect(page).toHaveURL(/#faq-2$/);
  const data = await page
    .locator('main script[type="application/ld+json"]')
    .allTextContents();
  expect(data.some((json) => json.includes('"FAQPage"'))).toBe(true);
});

test("size guide: each guide keeps its own size", async ({ page }) => {
  await page.goto("/en/size-guide", { waitUntil: "networkidle" });
  const men = page.getByRole("region", { name: "Men's tops", exact: true });
  const women = page.getByRole("region", { name: "Women's tops and dresses" });
  const before = await women.getByRole("table").innerText();
  await men.getByRole("radio", { name: "S", exact: true }).focus();
  await page.keyboard.press("ArrowRight");
  await expect(men.getByRole("radio", { name: "M" })).toBeChecked();
  const row = men.getByRole("row", { name: /Chest width/ });
  await expect(row.getByRole("cell")).toHaveText(["54", "21.5"]);
  expect(await women.getByRole("table").innerText()).toBe(before);
});

test("a known route without a page yet still shows our 404", async ({
  page,
}) => {
  await page.goto("/en/cart", { waitUntil: "networkidle" });
  await expect(
    page.getByRole("heading", { level: 1, name: "Page not found" }),
  ).toBeVisible();
});
