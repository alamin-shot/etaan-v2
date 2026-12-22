import { expect, test } from "@playwright/test";

// The browser-facing /api: contract envelopes, statuses, allowlist (M3 batch 7).
test.describe("/api catch-all", () => {
  test("listing returns cards with pagination meta, never cached", async ({
    request,
  }) => {
    const res = await request.get(
      "/api/catalog/products?category=men/shirts&size=M&size=L",
    );
    expect(res.status()).toBe(200);
    expect(res.headers()["cache-control"]).toBe("no-store");
    const body = await res.json();
    expect(body.data).toHaveLength(8);
    expect(body.meta.pagination).toEqual({
      page: 1,
      pageSize: 24,
      total: 8,
      totalPages: 1,
    });
    expect(body.data[0].price).toMatchObject({ currency: "BDT" });
  });

  test("product detail and a 404 envelope for unknown slugs", async ({
    request,
  }) => {
    const found = await request.get("/api/catalog/products/oxford-shirt");
    expect((await found.json()).data.name).toBe("Oxford shirt");
    const missing = await request.get("/api/catalog/products/nope");
    expect(missing.status()).toBe(404);
    expect((await missing.json()).error).toMatchObject({
      status: 404,
      code: "NOT_FOUND",
    });
  });

  test("422 for bad input, 404 for paths outside the allowlist", async ({
    request,
  }) => {
    const bad = await request.get("/api/catalog/products?pageSize=100");
    expect(bad.status()).toBe(422);
    expect((await bad.json()).error.fieldErrors).toEqual({
      pageSize: ["TOO_BIG"],
    });
    for (const path of [
      "/api/nope",
      "/api/orders",
      "/api/catalog/products/..%2Fadmin",
    ]) {
      expect((await request.get(path)).status(), path).toBe(404);
    }
  });

  test(
    "a forced mock fault comes back as the same error shape (development only)",
    {
      tag: "@dev-only",
    },
    async ({ request }) => {
      const res = await request.get("/api/content/home", {
        headers: { "x-mock-fault": "UNAVAILABLE" },
      });
      expect(res.status()).toBe(503);
      expect((await res.json()).error.code).toBe("UNAVAILABLE");
    },
  );
});
