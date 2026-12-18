import type { MockProduct } from "@/types/mocks/catalog";

const COLLECTION_SIZE = 16;

function topPerAudience(
  products: MockProduct[],
  score: (product: MockProduct) => number,
) {
  const ids = new Set<string>();
  for (const audience of ["men", "women", "juniors"]) {
    products
      .filter((product) => product.audience === audience)
      .sort((a, b) => score(a) - score(b))
      .slice(0, COLLECTION_SIZE)
      .forEach((product) => ids.add(product.id));
  }
  return ids;
}

// "New in" = 16 newest per audience; "Best sellers" = 16 best-ranked per audience (D-213 rules),
// over the products the shop shows now (A2: the admin can add, archive or publish).
export const newIds = (products: MockProduct[]) =>
  topPerAudience(products, (product) => -Date.parse(product.publishedAt));

export const bestSellerIds = (products: MockProduct[]) =>
  topPerAudience(products, (product) => product.salesRank);
