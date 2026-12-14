import { expect, test } from "@playwright/test";

import { signedHeaders } from "../helpers/revalidate";
import { REAL_URL, STUB_URL } from "../../playwright.config";

// D-219, on the real Next cache: "not found" is cached for hours, yet a product or category created
// a moment later shows on the very next request once its tags are invalidated (Part 7 §9).
const CASES = [
  {
    kind: "products",
    path: "e2e-new-shirt",
    url: "/en/p/e2e-new-shirt",
    api: "/api/catalog/products/e2e-new-shirt?locale=en",
    tags: ["product-index", "product-slug:e2e-new-shirt"],
  },
  {
    kind: "categories",
    path: "men/e2e-linen",
    url: "/en/c/men/e2e-linen",
    api: "/api/catalog/categories/men/e2e-linen?locale=en",
    tags: ["category-index", "category:men/e2e-linen"],
  },
];

for (const item of CASES) {
  test(`${item.kind}: a new item is not hidden by a cached 404`, async ({
    request,
  }) => {
    const status = async () =>
      (await request.get(`${REAL_URL}${item.url}`)).status();
    expect(await status()).toBe(404);

    await request.post(
      `${STUB_URL}/__create?kind=${item.kind}&path=${item.path}`,
    );
    // The backend has it now, but the shop still answers from its cache: the 404 really is cached.
    expect((await request.get(`${REAL_URL}${item.api}`)).status()).toBe(200);
    expect(await status()).toBe(404);

    const data = JSON.stringify({ tags: item.tags });
    const done = await request.post(`${REAL_URL}/api/revalidate`, {
      data,
      headers: signedHeaders(data),
    });
    expect(done.status()).toBe(204);

    const page = await request.get(`${REAL_URL}${item.url}`);
    expect(page.status()).toBe(200);
    expect(await page.text()).toContain(`Created ${item.path}`);
  });
}
