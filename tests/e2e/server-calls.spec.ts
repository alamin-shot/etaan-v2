import { expect, test } from "@playwright/test";

import { callRequest } from "../helpers/server-call";
import { shopCall } from "../helpers/server-calls-e2e";
import { prodURL } from "../helpers/e2e-servers";

// The shop's Server Function (D-297): contract envelopes, statuses, allow-listed reads only.
test.describe("shop server calls", () => {
  test("listing returns cards with pagination meta", async ({ request }) => {
    const url = "/catalog/products?category=men/shirts&size=M&size=L";
    const { status, body } = await shopCall(request, prodURL, "GET", url);
    expect(status).toBe(200);
    expect(body.data).toHaveLength(8);
    expect(body.meta.pagination).toEqual({
      page: 1,
      pageSize: 24,
      total: 8,
      totalPages: 1,
    });
    expect(body.data[0].price).toMatchObject({ currency: "BDT" });
  });

  test("product detail, and a 404 envelope for unknown slugs", async ({
    request,
  }) => {
    const get = (slug: string) =>
      shopCall(request, prodURL, "GET", `/catalog/products/${slug}`);
    expect((await get("oxford-shirt")).body.data.name).toBe("Oxford shirt");
    const missing = await get("nope");
    expect(missing.status).toBe(404);
    expect(missing.body.error).toMatchObject({
      status: 404,
      code: "NOT_FOUND",
    });
  });

  test("422 for bad input, 404 for anything outside the tables", async ({
    request,
  }) => {
    const call = (method: string, url: string) =>
      shopCall(request, prodURL, method, url);
    const bad = await call("GET", "/catalog/products?pageSize=100");
    expect(bad.status).toBe(422);
    expect(bad.body.error.fieldErrors).toEqual({ pageSize: ["TOO_BIG"] });
    expect((await call("GET", "//evil.example/x")).status).toBe(422);
    for (const url of ["/nope", "/orders", "/catalog/products/..%2Fadmin"]) {
      expect((await call("GET", url)).status, url).toBe(404);
    }
    expect((await call("POST", "/auth/login")).status).toBe(404);
    expect((await call("GET", "/admin/products")).status).toBe(404);
  });

  test("a call from another site is refused", async ({ request }) => {
    const { headers, data } = callRequest("callShop", "GET", "/time");
    const response = await request.post("/", {
      headers: { ...headers, origin: "https://evil.example" },
      data,
    });
    expect(response.status()).toBe(500);
    expect(await response.text()).not.toContain('"now"');
  });
});
