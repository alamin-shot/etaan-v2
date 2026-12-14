import { serializeListingParams } from "./serialize-listing-params";
import type { ListingParams, ProductSort } from "@/types/params/listing";

// Same page, new view state: "/en/c/men/shirts?colour=red". Keeps the search text (`q`) first.
export function listingUrl(
  pathname: `/${string}`,
  params: ListingParams,
  defaultSort: ProductSort,
  query?: string,
): `/${string}` {
  const extra: Record<string, string> = query ? { q: query } : {};
  return `${pathname}${serializeListingParams(params, defaultSort, extra)}`;
}
