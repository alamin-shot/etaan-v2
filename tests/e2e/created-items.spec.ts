import { expect, test } from "@playwright/test";

import { REAL_URL, STUB_URL } from "../../playwright.config";

// D-219, D-299, against a backend that never calls us: a product or category created there a moment
// ago is not hidden by the 404 its address gave before.
const CASES = [
  { kind: "products", path: "e2e-new-shirt", url: "/p/e2e-new-shirt" },
  { kind: "categories", path: "men/e2e-linen", url: "/c/men/e2e-linen" },
];

for (const item of CASES) {
  test(`${item.kind}: a new item shows within seconds`, async ({ request }) => {
    const status = async () =>
      (await request.get(`${REAL_URL}${item.url}`)).status();
    expect(await status()).toBe(404);

    await request.post(
      `${STUB_URL}/__create?kind=${item.kind}&path=${item.path}`,
    );
    await expect.poll(status, { timeout: 10_000 }).toBe(200);
    const page = await request.get(`${REAL_URL}${item.url}`);
    expect(await page.text()).toContain(`Created ${item.path}`);
  });
}
