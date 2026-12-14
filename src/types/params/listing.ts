import type {
  LISTING_FACET_KEYS,
  LISTING_VIEWS,
} from "@/constants/catalog/listing";
import type { PRODUCT_SORTS } from "@/constants/catalog/product-sorts";

export type ProductSort = (typeof PRODUCT_SORTS)[number];
export type ListingFacetKey = (typeof LISTING_FACET_KEYS)[number];
export type ListingView = (typeof LISTING_VIEWS)[number];

// A page's search params as Next.js passes them (and as URLSearchParams entries become).
export type RawSearchParams = Record<string, string | string[] | undefined>;

// Parsed listing/search view state. Prices are whole taka (the URL unit); the API gets poisha.
export type ListingParams = Record<ListingFacetKey, string[]> & {
  sort: ProductSort;
  page: number;
  view: ListingView;
  priceMin?: number;
  priceMax?: number;
  inStock: boolean;
};
