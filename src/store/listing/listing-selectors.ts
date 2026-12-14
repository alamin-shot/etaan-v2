import type { ListingStore } from "@/types/store/listing";

export const selectAdded = (state: ListingStore) => state.added;

export const selectProgress = (state: ListingStore) => ({
  shown: state.initialCount + state.added.length,
  total: state.total,
  lastPage: state.lastPage,
  hasMore: state.lastPage < state.totalPages,
  status: state.status,
});

export const selectListingActions = (state: ListingStore) => ({
  startLoading: state.startLoading,
  appendPage: state.appendPage,
  fail: state.fail,
});
