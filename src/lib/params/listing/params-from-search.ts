import { parseListingParams } from "./parse-listing-params";
import type { ProductSort, RawSearchParams } from "@/types/params/listing";

// "?colour=red&page=2" → typed view state + search text, the same parse as on the server.
export function paramsFromSearch(search: string, defaultSort: ProductSort) {
  const searchParams = new URLSearchParams(search);
  const raw: RawSearchParams = {};
  for (const key of new Set(searchParams.keys())) {
    raw[key] = searchParams.getAll(key);
  }
  const query = searchParams.get("q") ?? undefined;
  return {
    params: parseListingParams(raw, defaultSort),
    ...(query ? { query } : {}),
  };
}
