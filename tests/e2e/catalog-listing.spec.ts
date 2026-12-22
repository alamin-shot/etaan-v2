import { expect, test } from "@playwright/test";

// Category listing (M4): filtered links render on first paint, Load more appends and keeps ?page,
// refresh restores the exact view (D-217 Q6), density keeps the page, unknown categories 404.
const LISTING = "/c/men/topwear";
const cards = "main ul li a[href*='/p/']";

test("home renders the hero heading and product rails", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("h1")).toHaveCount(1);
  // The rails stream in, so keep counting until they arrive.
  await expect
    .poll(() => page.locator("main a[href*='/p/']").count())
    .toBeGreaterThan(8);
});

test("a shared filter link is correct on first paint", async ({ page }) => {
  await page.goto(`${LISTING}?colour=black&sort=price_asc`, {
    waitUntil: "commit",
  });
  await expect(page.locator(cards).first()).toBeVisible();
  await expect(
    page.getByRole("button", { name: /Filter \(1\)/ }),
  ).toBeVisible();
  const html = await (await page.request.get(`${LISTING}?colour=black`)).text();
  expect(html).toContain("/p/");
});

test("a letter or age size filters the list (D-288)", async ({ page }) => {
  // Wait for the products, not for a quiet network: repeated preloads of a second visit in the same
  // tab are never reported as finished.
  await page.goto("/c/juniors/topwear");
  await expect(page.locator(cards)).toHaveCount(24);
  await page.goto("/c/juniors/topwear?size=0-3M");
  await expect(page.locator(cards)).toHaveCount(5);
  await expect(page).toHaveURL(/size=0-3M/);
});

test("Load more appends, keeps ?page and survives refresh and back", async ({
  page,
}) => {
  await page.goto("/");
  await page.goto(LISTING, { waitUntil: "networkidle" });
  // The grid streams in: wait for the full first page before comparing counts.
  await expect(page.locator(cards)).toHaveCount(24);
  await page.getByRole("button", { name: "Load more" }).click();
  await expect(page).toHaveURL(/page=2/);
  await expect.poll(() => page.locator(cards).count()).toBeGreaterThan(24);
  const loaded = await page.locator(cards).count();
  await page.reload();
  await expect.poll(() => page.locator(cards).count()).toBe(loaded);
  await page.goBack();
  await expect(page).toHaveURL(/\/$/);
});

test("density change keeps the loaded page", async ({ page }) => {
  await page.goto(`${LISTING}?page=2`, { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "Images only" }).click();
  await expect(page).toHaveURL(/view=compact/);
  await expect(page).toHaveURL(/page=2/);
});

test("an unknown category shows the not-found page, noindex", async ({
  page,
}) => {
  const response = await page.goto("/c/no-such-category");
  expect(response?.status()).toBe(404);
  await expect(page.locator("head meta[name=robots]")).toHaveAttribute(
    "content",
    /noindex/,
  );
});
