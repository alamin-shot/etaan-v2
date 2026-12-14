"use client";

import { usePathname, useRouter } from "next/navigation";
import { useTransition } from "react";

import { useListingParams } from "./use-listing-params";
import { listingUrl } from "@/lib/params/listing/listing-url";
import { paramsFromSearch } from "@/lib/params/listing/params-from-search";
import type { ListingNavigation } from "@/types/hooks/listing";
import type { ListingParams, ProductSort } from "@/types/params/listing";

const NO_FILTERS = {
  productType: [],
  colour: [],
  size: [],
  season: [],
  fit: [],
  priceMin: undefined,
  priceMax: undefined,
  inStock: false,
} satisfies Partial<ListingParams>;

// Changes listing view state in the URL with router.replace (no history spam, §13.4); the server
// renders the new grid. `pending` is true until it arrives.
export function useListingNavigation(
  defaultSort: ProductSort,
): ListingNavigation {
  const router = useRouter();
  const pathname = usePathname();
  const { params, query } = useListingParams(defaultSort);
  const [pending, startTransition] = useTransition();
  // Changes start from the live URL: Load more writes `?page=` with history.replaceState, which
  // useSearchParams may not report, and a density change must keep that page (D-217).
  const go = (change: (current: ListingParams) => ListingParams) => {
    const live = paramsFromSearch(location.search, defaultSort);
    const url = listingUrl(
      `/${pathname.slice(1)}`,
      change(live.params),
      defaultSort,
      live.query,
    );
    startTransition(() => router.replace(url, { scroll: false }));
  };
  return {
    params,
    ...(query ? { query } : {}),
    pending,
    update: (changes) => go((live) => ({ ...live, ...changes, page: 1 })),
    setView: (view) => go((live) => ({ ...live, view })),
    clearAll: () => go((live) => ({ ...live, ...NO_FILTERS, page: 1 })),
  };
}
