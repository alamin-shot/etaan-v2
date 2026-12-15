import { expect, test } from "@playwright/test";

// D-238: old /en and /bn URLs move permanently (308) to the same page without the prefix, query
// kept, before any 404 logic.
for (const [from, to] of [
  ["/en", "/"],
  ["/bn", "/"],
  ["/en/c/men/shirts?size=M&page=2", "/c/men/shirts?size=M&page=2"],
  ["/bn/p/oxford-shirt?colour=navy", "/p/oxford-shirt?colour=navy"],
  ["/en/faq", "/faq"],
  ["/bn/search?q=shirt", "/search?q=shirt"],
  ["/en/nope", "/nope"],
] as const) {
  test(`${from} → 308 ${to}`, async ({ request }) => {
    const response = await request.get(from, { maxRedirects: 0 });
    expect(response.status()).toBe(308);
    // Next may send a relative Location; resolve both against one base.
    const location = new URL(response.headers()["location"] ?? "", "http://x");
    const expected = new URL(to, "http://x");
    expect(location.pathname).toBe(expected.pathname);
    expect(location.search).toBe(expected.search);
  });
}

test("following the redirect lands on the page", async ({ page }) => {
  const response = await page.goto("/bn/c/men?sort=price_asc");
  expect(response?.status()).toBe(200);
  await expect(page).toHaveURL(/\/c\/men\?sort=price_asc$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
});

test("an old URL for a missing page still ends in a 404", async ({ page }) => {
  const response = await page.goto("/en/nope");
  expect(response?.status()).toBe(404);
  await expect(page).toHaveURL(/\/nope$/);
});
