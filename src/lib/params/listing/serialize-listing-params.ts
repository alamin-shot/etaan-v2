import {
  DEFAULT_LISTING_VIEW,
  LISTING_FACET_KEYS,
} from "@/constants/catalog/listing";
import type { ListingParams, ProductSort } from "@/types/params/listing";

function priceParam({ priceMin, priceMax }: ListingParams) {
  if (priceMin === undefined && priceMax === undefined) return undefined;
  return `${priceMin ?? ""}-${priceMax ?? ""}`;
}

// Typed view state → query string ("" or "?colour=red&sort=price_asc"). Defaults are left out and
// the key order is fixed, so one view always has one URL.
export function serializeListingParams(
  params: ListingParams,
  defaultSort: ProductSort,
  extra: Record<string, string> = {},
): string {
  const search = new URLSearchParams(extra);
  for (const key of LISTING_FACET_KEYS) {
    if (params[key].length > 0) search.set(key, params[key].join(","));
  }
  const price = priceParam(params);
  if (price) search.set("price", price);
  if (params.inStock) search.set("inStock", "1");
  if (params.sort !== defaultSort) search.set("sort", params.sort);
  if (params.view !== DEFAULT_LISTING_VIEW) search.set("view", params.view);
  if (params.page > 1) search.set("page", String(params.page));
  const query = search.toString();
  return query ? `?${query}` : "";
}
