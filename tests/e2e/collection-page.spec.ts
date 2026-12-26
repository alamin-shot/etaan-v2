import { expect, test } from "@playwright/test";

import { expectNoAxe } from "../helpers/admin-parts-e2e";
import { REAL_URL } from "../helpers/e2e-servers";

// A collection in the shop (D-329), on the server whose backend is the stub.
test("a collection has its own page; an unknown one is a real 404", async ({
  page,
}) => {
  const url = `${REAL_URL}/collections/eid-2027`;
  const html = await (await page.request.get(url)).text();
  expect(html).toContain("<h1");
  expect((await page.request.get(`${REAL_URL}/collections/no`)).status()).toBe(
    404,
  );
  await page.goto(url);
  await expect(
    page.getByRole("heading", { level: 1, name: "Eid 2027" }),
  ).toBeVisible();
  await expect(page).toHaveTitle(/Eid 2027/);
  await expect(page.locator('a[href^="/p/"]').first()).toBeVisible();
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    /\/collections\/eid-2027$/,
  );
  await expectNoAxe(page);
  const map = await page.request.get(
    `${REAL_URL}/sitemaps/sitemap/categories.xml`,
  );
  expect(await map.text()).toContain("/collections/eid-2027");
});
