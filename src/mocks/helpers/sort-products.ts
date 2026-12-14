import type { ProductFilters } from "@/types/api/catalog";
import type { Locale } from "@/types/i18n/locale";
import type {
  MockPricedProduct,
  MockProductCompare,
} from "@/types/mocks/catalog";

const byNewest: MockProductCompare = (a, b) =>
  b.publishedAt.localeCompare(a.publishedAt);

// Stable sort; ties keep catalogue order. "relevance" keeps the incoming order (search ranks first).
export function sortProducts(
  products: MockPricedProduct[],
  sort: ProductFilters["sort"],
  locale: Locale,
) {
  const compare: Record<ProductFilters["sort"], MockProductCompare | null> = {
    relevance: null,
    newest: byNewest,
    best_selling: (a, b) => a.salesRank - b.salesRank,
    price_asc: (a, b) => a.currentPrice - b.currentPrice,
    price_desc: (a, b) => b.currentPrice - a.currentPrice,
    name_asc: (a, b) => a.name[locale].localeCompare(b.name[locale], locale),
  };
  const chosen = compare[sort];
  return chosen ? [...products].sort(chosen) : products;
}
