import { MOCK_SIZE_SETS } from "@/mocks/data/catalog/options";
import { colourOf, option } from "@/mocks/helpers/option-label";
import type { Facets } from "@/types/api/catalog";
import type { Locale } from "@/types/i18n/locale";
import type { MockPricedProduct } from "@/types/mocks/catalog";

function count(values: (string | undefined)[]) {
  const counts = new Map<string, number>();
  for (const value of values)
    if (value) counts.set(value, (counts.get(value) ?? 0) + 1);
  return counts;
}

const SIZE_ORDER = Object.values(MOCK_SIZE_SETS).flat();

// Filter options with product counts for a set of products (D-137). Sizes keep size-chart order.
export function buildFacets(
  products: MockPricedProduct[],
  locale: Locale,
): Facets {
  const sizes = count(products.flatMap((p) => p.sizes));
  const values = (
    counts: Map<string, number>,
    list: "fit" | "productType" | "season",
  ) =>
    [...counts].map(([code, n]) => ({
      ...option(list, code, locale),
      count: n,
    }));
  const prices = products.map((p) => p.currentPrice);
  return {
    size: [...sizes]
      .sort(([a], [b]) => SIZE_ORDER.indexOf(a) - SIZE_ORDER.indexOf(b))
      .map(([code, n]) => ({ code, label: code, count: n })),
    colour: [...count(products.flatMap((p) => p.colours))].map(([code, n]) => {
      const { name, swatch } = colourOf(code, locale);
      return { code, label: name, swatch, count: n };
    }),
    price: {
      min: { amount: prices.length ? Math.min(...prices) : 0, currency: "BDT" },
      max: { amount: prices.length ? Math.max(...prices) : 0, currency: "BDT" },
    },
    fit: values(count(products.map((p) => p.fit)), "fit"),
    productType: values(
      count(products.map((p) => p.productType)),
      "productType",
    ),
    season: values(count(products.map((p) => p.season)), "season"),
  };
}
