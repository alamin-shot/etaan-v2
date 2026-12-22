import { expect, test } from "@playwright/test";

import { adminUrl, staffSignIn } from "../helpers/admin-e2e";
import { TLS_DIR, TLS_URL } from "../helpers/e2e-https";

test.use({ ignoreHTTPSErrors: true });

// Admin smoke test in every browser: sign-in with the __Secure- cookies, then the main pages.
test("staff sign in and open the main pages", async ({
  page,
  browserName,
  baseURL: http,
}) => {
  test.setTimeout(60_000);
  const safari = browserName === "webkit";
  test.skip(safari && !TLS_DIR, "needs https: set E2E_TLS_DIR");
  const baseURL = safari ? TLS_URL : http;
  await page.goto(adminUrl(baseURL, "/"), { waitUntil: "networkidle" });
  await staffSignIn(page);
  for (const [path, title] of [
    ["/products", "Products"],
    ["/orders", "Orders"],
    ["/categories", "Categories"],
  ] as const) {
    await page.goto(adminUrl(baseURL, path));
    await expect(
      page.getByRole("heading", { level: 1, name: title }),
    ).toBeVisible();
  }
});
