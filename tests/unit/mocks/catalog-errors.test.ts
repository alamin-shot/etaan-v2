import { describe, expect, it } from "vitest";

import { testRouter } from "../../helpers/mock-router";

const get = (path: `/${string}`, query: Record<string, string> = {}) =>
  testRouter({ method: "GET", path, query });

describe("catalog mock errors use the error envelope", () => {
  it("404 for unknown product, category and size guide", async () => {
    for (const path of [
      "/catalog/products/nope",
      "/catalog/products/nope/availability",
      "/catalog/categories/men/nope",
      "/catalog/size-guides/nope",
    ] as const) {
      const res = await get(path, { locale: "en" });
      expect(res).toMatchObject({
        status: 404,
        body: { error: { code: "NOT_FOUND" } },
      });
    }
    expect(
      (await get("/catalog/products", { locale: "en", category: "nope" }))
        .status,
    ).toBe(404);
  });

  it("422 with field errors for bad input", async () => {
    const res = await get("/catalog/products", {
      locale: "en",
      pageSize: "100",
    });
    expect(res).toMatchObject({
      status: 422,
      body: {
        error: {
          code: "VALIDATION_FAILED",
          fieldErrors: { pageSize: ["TOO_BIG"] },
        },
      },
    });
    expect((await get("/search", { locale: "en" })).status).toBe(422);
    expect(
      (await get("/search/suggest", { locale: "en", q: "a" })).status,
    ).toBe(422);
    expect((await get("/catalog/categories")).status).toBe(422);
  });

  it("returns an empty page past the end, not an error", async () => {
    const res = await get("/catalog/products", { locale: "en", page: "99" });
    expect(res).toMatchObject({
      status: 200,
      body: {
        data: [],
        meta: { pagination: { page: 99, total: 120, totalPages: 5 } },
      },
    });
  });
});
