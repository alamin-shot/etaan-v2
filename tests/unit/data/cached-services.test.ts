import { beforeEach, describe, expect, it, vi } from "vitest";

import { testRouter } from "../../helpers/mock-router";
import { CONTENT_LIFE } from "@/constants/cache/lifetimes";
import { getProductCached } from "@/services/catalog/get-product-cached";
import { listProductsCached } from "@/services/catalog/list-products-cached";
import { getNavigationCached } from "@/services/content/get-navigation-cached";
import { productListQuerySchema } from "@/validations/api/catalog/product-query-schema";

vi.mock("server-only", () => ({}));
const tags: string[] = [];
const lives: unknown[] = [];
vi.mock("next/cache", () => ({
  cacheTag: (...names: string[]) => tags.push(...names),
  cacheLife: (profile: unknown) => lives.push(profile),
}));
let failing = false;
const calledPaths: string[] = [];
vi.mock("@/lib/data-source/resolve-data-source", () => ({
  resolveDataSource:
    async () => (request: Parameters<typeof testRouter>[0]) => {
      calledPaths.push(request.path);
      if (failing) return { status: 503, body: null };
      return testRouter(request);
    },
}));

describe("cached services (D-011, Part 7 §9 tags)", () => {
  beforeEach(() => {
    tags.length = 0;
    lives.length = 0;
  });

  it("navigation is tagged nav + announcement and asks again after 5 minutes", async () => {
    const result = await getNavigationCached();
    expect(result.ok).toBe(true);
    expect(tags).toEqual(["nav", "announcement"]);
    expect(lives).toEqual([CONTENT_LIFE]);
  });

  it("listing tags category and every card's price and stock, ~60 s", async () => {
    const query = productListQuerySchema.parse({
      category: "men/shirts",
    });
    const result = await listProductsCached(query);
    if (!result.ok) throw new Error(result.error.code);
    expect(result.meta.pagination.total).toBe(8);
    expect(tags).toContain("listing");
    expect(tags).toContain("category:men/shirts");
    expect(tags).toContain(`price:${result.data[0]?.id}`);
    expect(tags).toContain(`stock:${result.data[0]?.id}`);
    expect(lives).toEqual(["minutes"]);
  });

  it("product detail is tagged by slug, id and its categories (L3); a NOT_FOUND is cached the same, under its slug tag", async () => {
    const found = await getProductCached("oxford-shirt");
    expect(found.ok).toBe(true);
    expect(tags).toEqual([
      "product-slug:oxford-shirt",
      "product:prd_001",
      "category:men/shirts",
    ]);
    lives.length = 0;
    tags.length = 0;
    expect(await getProductCached("nope")).toMatchObject({
      ok: false,
      error: { code: "NOT_FOUND" },
    });
    expect(lives).toEqual([CONTENT_LIFE]);
    expect(tags).toEqual(["product-slug:nope"]);
  });

  it("other failures are kept only for seconds", async () => {
    failing = true;
    expect(await getProductCached("oxford-shirt")).toMatchObject({
      ok: false,
      error: { status: 503 },
    });
    failing = false;
    expect(lives).toEqual(["seconds"]);
  });

  it("never sends an unsafe slug to the backend", async () => {
    calledPaths.length = 0;
    for (const slug of ["../admin", "a/b", "A", "x?y=1", "%2e%2e"]) {
      expect(await getProductCached(slug)).toMatchObject({
        ok: false,
        error: { status: 404 },
      });
    }
    expect(calledPaths).toEqual([]);
  });
});
