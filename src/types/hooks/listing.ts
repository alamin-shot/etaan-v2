import type { ProductCard, ProductListQuery } from "@/types/api/catalog";
import type { Disclosure } from "@/types/hooks/overlay";
import type {
  ListingFacetKey,
  ListingParams,
  ListingView,
  ProductSort,
} from "@/types/params/listing";

export type ListingUrlState = {
  params: ListingParams;
  /** Search text (`q`), kept on every listing URL change of the search page. */
  query?: string;
};

export type ListingNavigation = ListingUrlState & {
  /** Filter/sort changes: page back to 1 (§13.4), history replaced. */
  update: (changes: Partial<ListingParams>) => void;
  setView: (view: ListingView) => void;
  clearAll: () => void;
  pending: boolean;
};

export type FiltersApi = ListingNavigation & {
  drawer: Disclosure;
  openFacet: string | null;
  setOpenFacet: (facet: string | null) => void;
  toggle: (key: ListingFacetKey, code: string) => void;
  setSort: (sort: ProductSort) => void;
  setInStock: (inStock: boolean) => void;
  activeCount: number;
};

export type PriceRangeApi = {
  value: [number, number];
  onChange: (value: [number, number]) => void;
};

export type LoadMoreApi = {
  added: ProductCard[];
  shown: number;
  total: number;
  hasMore: boolean;
  loading: boolean;
  failed: boolean;
  loadMore: () => void;
};

export type LoadMoreOptions = {
  /** Search text; without it the category listing is asked. */
  q?: string;
  defaultSort: ProductSort;
  /** The API query the server used for page 1 (unknown codes already dropped); Load more only
   * changes `page`, so added pages always match the first ones. */
  baseQuery: ProductListQuery;
};
