import { beforeEach, describe, expect, it, vi } from "vitest";

import { categoryTags, productTags, stockTags } from "@/lib/cache/catalog-tags";
import { refreshTags } from "@/lib/cache/refresh-tags";

vi.mock("server-only", () => ({}));
const calls: [string, unknown][] = [];
vi.mock("next/cache", () => ({
  revalidateTag: (tag: string, profile: unknown) => calls.push([tag, profile]),
}));

// A2 batch 1: which shop caches an admin catalogue change refreshes (plan 07 §9, plan 17 §4).
describe("catalogue cache tags", () => {
  beforeEach(() => {
    calls.length = 0;
  });

  it("a product change covers its page, price, stock, lists, index and sitemap", () => {
    const tags = productTags({ id: "prd_001", slug: "pocket-tee" });
    expect(tags).toEqual(
      expect.arrayContaining([
        "product:prd_001",
        "product-slug:pocket-tee",
        "price:prd_001",
        "stock:prd_001",
        "product-index",
        "listing",
        "home",
        "nav",
        "sitemap",
        "llms",
      ]),
    );
  });

  it("a slug change also refreshes the old address", () => {
    const tags = productTags({ id: "prd_001", slug: "new-tee" }, "pocket-tee");
    expect(tags).toContain("product-slug:pocket-tee");
    expect(tags).toContain("product-slug:new-tee");
    expect(productTags({ id: "p", slug: "a" }, "a")).toHaveLength(
      productTags({ id: "p", slug: "a" }).length,
    );
  });

  it("stock and category changes", () => {
    expect(stockTags("prd_001")).toEqual(["stock:prd_001", "listing"]);
    expect(categoryTags("men/shirts")).toEqual(
      expect.arrayContaining([
        "category:men/shirts",
        "facets:men/shirts",
        "category-index",
        "nav",
        "listing",
      ]),
    );
  });

  it("money, stock and existence expire at once; content refreshes in the background", () => {
    refreshTags(["price:prd_001", "home", "home", "product-index"]);
    expect(calls).toEqual([
      ["price:prd_001", { expire: 0 }],
      ["home", "max"],
      ["product-index", { expire: 0 }],
    ]);
  });

  it("a new item refreshes every tag at once", () => {
    refreshTags(["home", "nav"], true);
    expect(calls).toEqual([
      ["home", { expire: 0 }],
      ["nav", { expire: 0 }],
    ]);
  });
});
