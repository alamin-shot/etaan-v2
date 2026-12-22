import { parseCodeList } from "./parse-code-list";
import { parsePriceRange } from "./parse-price-range";
import { readParam } from "./read-param";
import {
  DEFAULT_LISTING_VIEW,
  LISTING_FACET_KEYS,
  LISTING_VIEWS,
} from "@/constants/catalog/listing";
import { PRODUCT_SORTS } from "@/constants/catalog/product-sorts";
import type {
  ListingParams,
  ProductSort,
  RawSearchParams,
} from "@/types/params/listing";

function pick<T extends string>(list: readonly T[], value: string | undefined) {
  return list.find((item) => item === value);
}

function parsePage(value: string | undefined) {
  const page = /^\d{1,4}$/.test(value ?? "") ? Number(value) : 1;
  return page >= 1 ? page : 1;
}

// The one place listing/search URLs become typed values (§13.2). Bad or unknown values fall back to
// defaults; they never cause an error page.
export function parseListingParams(
  raw: RawSearchParams,
  defaultSort: ProductSort,
): ListingParams {
  const facets = Object.fromEntries(
    LISTING_FACET_KEYS.map((key) => [
      key,
      parseCodeList(readParam(raw, key), key === "size"),
    ]),
  );
  return {
    productType: [],
    colour: [],
    size: [],
    season: [],
    fit: [],
    ...facets,
    sort: pick(PRODUCT_SORTS, readParam(raw, "sort")) ?? defaultSort,
    page: parsePage(readParam(raw, "page")),
    view: pick(LISTING_VIEWS, readParam(raw, "view")) ?? DEFAULT_LISTING_VIEW,
    ...parsePriceRange(readParam(raw, "price")),
    inStock: readParam(raw, "inStock") === "1",
  };
}
