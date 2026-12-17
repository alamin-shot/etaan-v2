import { expect, test } from "@playwright/test";

import { adminUrl, pageFetch } from "../helpers/admin-e2e";

// Host split (D-147, plan 16 §2): the admin lives on its own host only, with its own CSP.
test.describe("admin host", () => {
  test("the shop host has no admin pages and no staff API", async ({
    request,
  }) => {
    expect((await request.get("/admin")).status()).toBe(404);
    expect((await request.get("/admin/login")).status()).toBe(404);
    expect((await request.get("/api/admin/auth/me")).status()).toBe(404);
  });

  test("the admin host: own CSP, never indexed, other APIs and unknown pages 404", async ({
    page,
    baseURL,
  }) => {
    const login = await page.goto(adminUrl(baseURL, "/login"));
    expect(login?.status()).toBe(200);
    const headers = login?.headers() ?? {};
    expect(headers["content-security-policy"]).toContain(
      "frame-ancestors 'none'",
    );
    expect(headers["content-security-policy"]).not.toContain(
      "googletagmanager",
    );
    expect(headers["x-robots-tag"]).toBe("noindex, nofollow");
    expect((await pageFetch(page, "/api/catalog/product-index")).status).toBe(
      404,
    );
    const robots = await pageFetch(page, "/robots.txt");
    expect(robots.text).toContain("Disallow: /");
    const unknown = await page.goto(adminUrl(baseURL, "/no-such-page"));
    expect(unknown?.status()).toBe(404);
    await expect(
      page.getByRole("heading", { name: "Page not found" }),
    ).toBeVisible();
    // The admin's own 404 (its link back to the overview), not the shop's.
    await expect(
      page.getByRole("link", { name: "Go to the overview" }),
    ).toBeVisible();
  });
});
