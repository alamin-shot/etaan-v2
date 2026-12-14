import { describe, expect, it } from "vitest";

import { cacheTags } from "@/lib/cache/cache-tags";

// Names must match the Part 7 §9 tag map exactly, or admin invalidation misses (D-213).
describe("cache tags", () => {
  it("uses the §9 names", () => {
    expect(cacheTags.nav()).toBe("nav");
    expect(cacheTags.announcement()).toBe("announcement");
    expect(cacheTags.listing()).toBe("listing");
    expect(cacheTags.categoryIndex()).toBe("category-index");
    expect(cacheTags.productIndex()).toBe("product-index");
    expect(cacheTags.product("p1")).toBe("product:p1");
    expect(cacheTags.productSlug("oxford-shirt")).toBe(
      "product-slug:oxford-shirt",
    );
    expect(cacheTags.price("p1")).toBe("price:p1");
    expect(cacheTags.stock("p1")).toBe("stock:p1");
    expect(cacheTags.category("men-shirts")).toBe("category:men-shirts");
    expect(cacheTags.facets("men-shirts")).toBe("facets:men-shirts");
    expect(cacheTags.home()).toBe("home");
    expect(cacheTags.landing("men")).toBe("landing:men");
    expect(cacheTags.page("about")).toBe("page:about");
    expect(cacheTags.sizeGuide("tops")).toBe("size-guide:tops");
    expect(cacheTags.sizeGuidePage()).toBe("size-guide-page");
  });
});
