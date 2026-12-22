import { expect, test } from "@playwright/test";
import type { APIRequestContext } from "@playwright/test";

import { adminUrl } from "../helpers/admin-e2e";
import { functionId } from "../helpers/server-call";

// The admin at /admin on the shop's own domain (D-269): its own strict CSP, never indexed or
// cached, no analytics; the shop never loads admin code; the old admin-host paths are gone.
const THIRD_PARTY = /googletagmanager|google-analytics|facebook\.net|fbevents/;

const scriptsOf = (html: string) =>
  [...html.matchAll(/<script[^>]*\ssrc="([^"]+)"/g)].map((m) => m[1] ?? "");

async function locsOf(request: APIRequestContext, path: string) {
  const xml = await (await request.get(path)).text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1] ?? "");
}

test.describe("admin isolation", () => {
  test("/admin: strict CSP, noindex, no-store, no third-party scripts", async ({
    page,
    baseURL,
  }) => {
    const login = await page.goto(adminUrl(baseURL, "/login"));
    expect(login?.status()).toBe(200);
    const headers = login?.headers() ?? {};
    const csp = headers["content-security-policy"] ?? "";
    expect(csp).toContain("frame-ancestors 'none'");
    expect(csp).not.toMatch(THIRD_PARTY);
    expect(headers["x-robots-tag"]).toBe("noindex, nofollow");
    expect(headers["cache-control"]).toContain("no-store");
    const html = (await login?.text()) ?? "";
    expect(html).not.toMatch(THIRD_PARTY);
    for (const src of scriptsOf(html)) expect(src).toMatch(/^\/(?!\/)/);

    const unknown = await page.goto(adminUrl(baseURL, "/no-such-page"));
    expect(unknown?.status()).toBe(404);
    await expect(
      page.getByRole("link", { name: "Go to the overview" }),
    ).toBeVisible();
  });

  test("shop pages keep the shop CSP and load no admin code", async ({
    request,
  }) => {
    for (const path of ["/", "/p/shirt-dress", "/c/men/shirts"]) {
      const res = await request.get(path);
      expect(res.status(), path).toBe(200);
      expect(res.headers()["x-robots-tag"], path).toBeUndefined();
      for (const src of scriptsOf(await res.text())) {
        if (!src.startsWith("/_next/")) continue;
        // The staff Server Function's id: without it a page cannot ask for staff data (D-297).
        const code = await (await request.get(src)).text();
        expect(code, src).not.toContain(functionId("callStaff"));
        expect(code, src).not.toContain("__Secure-adm_");
      }
    }
  });

  test("the old admin-host paths and every /api address are gone", async ({
    request,
  }) => {
    for (const path of [
      "/api/admin/auth/me",
      "/api/cart",
      "/api/revalidate",
      "/revalidate",
      "/catalog-exists/p/oxford-shirt",
      "/bff/cart",
      "/admin/api/auth/me",
      "/products",
      "/login/2fa",
      "/admin/robots.txt",
    ]) {
      expect((await request.get(path)).status(), path).toBe(404);
    }
  });

  test("robots.txt shuts /admin; sitemap and llms.txt never name it", async ({
    request,
  }) => {
    expect(await (await request.get("/robots.txt")).text()).toContain(
      "Disallow: /admin",
    );
    const pages: string[] = [];
    for (const loc of await locsOf(request, "/sitemap.xml")) {
      const path = new URL(loc).pathname;
      if (path.endsWith(".xml")) pages.push(...(await locsOf(request, path)));
      else pages.push(loc);
    }
    expect(pages.length).toBeGreaterThan(10);
    expect(pages.filter((loc) => loc.includes("/admin"))).toEqual([]);
    expect(await (await request.get("/llms.txt")).text()).not.toContain(
      "/admin",
    );
  });
});
