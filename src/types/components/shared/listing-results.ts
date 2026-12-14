import type { ReactNode } from "react";

import type { ProductCard, ProductListQuery } from "@/types/api/catalog";
import type {
  ListingHoleProps,
  ListingLabels,
  ListingScope,
} from "@/types/components/shared/listing";
import type { ProductCardLabels } from "@/types/components/shared/product-card";
import type { Locale } from "@/types/i18n/locale";
import type { Messages } from "@/types/i18n/messages";
import type { ListingParams, ListingView } from "@/types/params/listing";

// Props of the results area: grid, Load more, page links, empty state (split from listing.ts).

export type ListingGridProps = {
  view: ListingView;
  locale: Locale;
  labels: ProductCardLabels;
  children: ReactNode;
};

export type LoadMoreProps = Pick<ListingScope, "defaultSort"> & {
  /** Search text: Load more asks the search instead of the category listing. */
  q?: string;
  baseQuery: ProductListQuery;
  labels: Pick<
    ListingLabels,
    "loadMore" | "loading" | "showing" | "loadFailed"
  >;
  locale: Locale;
};

export type PageLinksProps = {
  /** The clean listing path ("/en/c/men/shirts"); links add only `?page=n`. */
  basePath: `/${string}`;
  totalPages: number;
  label: string;
  pageLabel: string;
  /** Extra params kept on every page link (search text). */
  query?: string;
  locale: Locale;
};

export type EmptyResultsProps = {
  title: string;
  text: string;
  linkLabel: string;
  href: `/${string}`;
};

export type ListingResultsProps = ListingHoleProps & {
  /** Clean path of this listing ("/en/c/men/shirts"): page links and "remove all". */
  basePath: `/${string}`;
  /** Name for the ItemList JSON-LD (the category name or the search text). */
  listName: string;
};

export type ListingResultsViewProps = Omit<
  ListingResultsProps,
  "searchParams" | "facets"
> & {
  /** Search text, on the search page only. */
  q?: string;
  params: ListingParams;
  products: readonly ProductCard[];
  baseQuery: ProductListQuery;
  pagination: { total: number; totalPages: number; lastPage: number };
  labels: ListingLabels;
  text: Pick<
    Messages["catalog"],
    | "productCount"
    | "emptyTitle"
    | "emptyText"
    | "removeAll"
    | "pages"
    | "pageLink"
  >;
};
