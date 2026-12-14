import { MOCK_PRODUCTS } from "@/mocks/data/catalog/products";
import type { MockProduct } from "@/types/mocks/catalog";

const COLLECTION_SIZE = 16;

function topPerAudience(score: (product: MockProduct) => number) {
  const ids = new Set<string>();
  for (const audience of ["men", "women", "juniors"]) {
    MOCK_PRODUCTS.filter((product) => product.audience === audience)
      .sort((a, b) => score(a) - score(b))
      .slice(0, COLLECTION_SIZE)
      .forEach((product) => ids.add(product.id));
  }
  return ids;
}

// "New in" = 16 newest per audience; "Best sellers" = 16 best-ranked per audience (D-213 rules).
export const NEW_IDS = topPerAudience(
  (product) => -Date.parse(product.publishedAt),
);
export const BEST_SELLER_IDS = topPerAudience((product) => product.salesRank);
