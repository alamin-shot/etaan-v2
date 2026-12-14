import type { ProductFilters } from "@/types/api/catalog";
import type { MockPricedProduct } from "@/types/mocks/catalog";

const matchesAny = (selected: string[], values: (string | undefined)[]) =>
  selected.length === 0 ||
  values.some((value) => value !== undefined && selected.includes(value));

// Facet filters: OR inside one facet, AND across facets. Price uses the current price (poisha).
export function filterProducts(
  products: MockPricedProduct[],
  filters: ProductFilters,
) {
  return products.filter(
    (product) =>
      matchesAny(filters.size, product.sizes) &&
      matchesAny(filters.colour, product.colours) &&
      matchesAny(filters.fit, [product.fit]) &&
      matchesAny(filters.productType, [product.productType]) &&
      matchesAny(filters.season, [product.season]) &&
      (filters.priceMin === undefined ||
        product.currentPrice >= filters.priceMin) &&
      (filters.priceMax === undefined ||
        product.currentPrice <= filters.priceMax) &&
      (!filters.inStock || product.inStock),
  );
}
