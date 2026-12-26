import type { Facets } from "@/types/api/catalog";
import type { ProductCardLabels } from "@/types/components/shared/product-card";
import type {
  ListingFacetKey,
  ListingView,
  ProductSort,
  RawSearchParams,
} from "@/types/params/listing";

// Every word the listing UI needs, built once on the server (listing-labels.ts).
export type ListingLabels = {
  filter: string;
  apply: string;
  clearAll: string;
  close: string;
  sort: string;
  sorts: Record<ProductSort, string>;
  facets: Record<ListingFacetKey | "price" | "availability", string>;
  inStockOnly: string;
  priceMin: string;
  priceMax: string;
  gridView: string;
  views: Record<ListingView, string>;
  loadMore: string;
  loading: string;
  showing: string;
  loadFailed: string;
  card: ProductCardLabels;
};

// What the listing parts share: where they are and how they read the URL.
export type ListingScope = {
  defaultSort: ProductSort;
  /** Sorts offered here ("relevance" only on search). */
  sorts: readonly ProductSort[];
};

export type ListingHoleProps = ListingScope & {
  searchParams: Promise<RawSearchParams>;
  /** The filters offered here; none on a collection. */
  facets?: Facets;
  /** Category path for the API ("men/shirts"); undefined on search. */
  category?: string;
  /** Collection id: only its products. */
  collection?: string;
};

export type ListingToolbarViewProps = ListingScope & {
  facets: Facets;
  labels: ListingLabels;
};

export type ListingToolbarProps = ListingToolbarViewProps;
