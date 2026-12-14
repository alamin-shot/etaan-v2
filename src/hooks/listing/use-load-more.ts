"use client";

import { useShallow } from "zustand/react/shallow";

import { useListingStore } from "@/hooks/store/use-listing-store";
import { listingUrl } from "@/lib/params/listing/listing-url";
import { paramsFromSearch } from "@/lib/params/listing/params-from-search";
import { loadListingPage } from "@/lib/catalog/load-listing-page";
import {
  selectAdded,
  selectListingActions,
  selectProgress,
} from "@/store/listing/listing-selectors";
import type { LoadMoreApi, LoadMoreOptions } from "@/types/hooks/listing";

// Load more (D-136, D-217): fetch the next page through /api, append it, and write `?page=n` with
// history.replaceState. That updates the URL (and useSearchParams) without asking the server to
// render the grid again, which would repeat the added cards. Refresh/back restore pages 1..n.
export function useLoadMore({
  q,
  baseQuery,
  defaultSort,
}: LoadMoreOptions): LoadMoreApi {
  const added = useListingStore(selectAdded);
  const progress = useListingStore(useShallow(selectProgress));
  const { startLoading, appendPage, fail } = useListingStore(
    useShallow(selectListingActions),
  );
  const loadMore = async () => {
    if (progress.status === "loading" || !progress.hasMore) return;
    const page = progress.lastPage + 1;
    startLoading();
    const result = await loadListingPage({ ...baseQuery, page }, q).catch(
      () => null,
    );
    if (!result?.ok) return fail();
    appendPage(result.data, page);
    const path = `/${location.pathname.slice(1)}` as const;
    const live = paramsFromSearch(location.search, defaultSort);
    const url = listingUrl(
      path,
      { ...live.params, page },
      defaultSort,
      live.query,
    );
    history.replaceState(null, "", url);
  };
  return {
    added,
    shown: progress.shown,
    total: progress.total,
    hasMore: progress.hasMore,
    loading: progress.status === "loading",
    failed: progress.status === "error",
    loadMore: () => void loadMore(),
  };
}
