import { MOCK_PRODUCTS } from "@/mocks/data/catalog/products";
import { BEST_SELLER_IDS, NEW_IDS } from "@/mocks/helpers/collection-sets";
import { childrenOf } from "@/mocks/helpers/find-category";
import { priceAt } from "@/mocks/helpers/price-at";
import type { MockCategory, MockPricedProduct } from "@/types/mocks/catalog";

// Products shown on a category page, priced at `now`. Collections apply their rule (D-213).
export function categoryProducts(
  category: MockCategory,
  now: Date,
): MockPricedProduct[] {
  const priced = MOCK_PRODUCTS.map((product) => priceAt(product, now));
  const audience = category.id.split("/")[0];
  // A collection without a parent covers every audience (shop-wide sale, D-221).
  const shopWide = category.kind === "collection" && !category.parentId;
  const inAudience = shopWide
    ? priced
    : priced.filter((product) => product.audience === audience);
  switch (category.kind) {
    case "audience":
      return inAudience;
    case "group": {
      const leaves = new Set(childrenOf(category.id).map((child) => child.id));
      return inAudience.filter((product) =>
        product.categories.some((id) => leaves.has(id)),
      );
    }
    case "collection":
      if (category.rule === "new")
        return inAudience.filter((p) => NEW_IDS.has(p.id));
      if (category.rule === "best_sellers") {
        return inAudience.filter((p) => BEST_SELLER_IDS.has(p.id));
      }
      return inAudience.filter((p) => p.currentCompareAt !== undefined);
    default:
      return inAudience.filter((product) =>
        product.categories.includes(category.id),
      );
  }
}
