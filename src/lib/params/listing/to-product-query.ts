import { PAGE_SIZE_DEFAULT } from "@/constants/catalog/pagination";
import type { Facets, ProductListQuery } from "@/types/api/catalog";
import type { Locale } from "@/types/i18n/locale";
import type { ListingFacetKey, ListingParams } from "@/types/params/listing";

const POISHA_PER_TAKA = 100;

// View state → the API query for one page. Codes the category does not offer are dropped (a stale
// shared link still shows products); taka become poisha (D-029).
export function toProductQuery(
  params: ListingParams,
  options: { locale: Locale; page: number; category?: string; facets?: Facets },
): ProductListQuery {
  const known = (key: ListingFacetKey) => {
    const offered = options.facets?.[key].map((value) => value.code);
    return offered
      ? params[key].filter((code) => offered.includes(code))
      : params[key];
  };
  return {
    locale: options.locale,
    ...(options.category ? { category: options.category } : {}),
    sort: params.sort,
    page: options.page,
    pageSize: PAGE_SIZE_DEFAULT,
    productType: known("productType"),
    colour: known("colour"),
    size: known("size"),
    season: known("season"),
    fit: known("fit"),
    ...(params.priceMin !== undefined
      ? { priceMin: params.priceMin * POISHA_PER_TAKA }
      : {}),
    ...(params.priceMax !== undefined
      ? { priceMax: params.priceMax * POISHA_PER_TAKA }
      : {}),
    ...(params.inStock ? { inStock: true } : {}),
  };
}
