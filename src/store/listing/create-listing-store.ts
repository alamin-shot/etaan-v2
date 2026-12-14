import { devtools } from "zustand/middleware";
import { createStore } from "zustand/vanilla";

import type { ListingInit, ListingStore } from "@/types/store/listing";

// One store per listing view, created by ListingStoreProvider (never a module singleton: it starts
// from server data, §10.7).
export function createListingStore(init: ListingInit) {
  return createStore<ListingStore>()(
    devtools(
      (set) => ({
        ...init,
        added: [],
        status: "idle",
        startLoading: () =>
          set({ status: "loading" }, false, "listing/startLoading"),
        appendPage: (cards, page) =>
          set(
            (state) => ({
              added: [...state.added, ...cards],
              lastPage: page,
              status: "idle",
            }),
            false,
            "listing/appendPage",
          ),
        fail: () => set({ status: "error" }, false, "listing/fail"),
      }),
      { name: "listing", enabled: process.env.NODE_ENV === "development" },
    ),
  );
}
