"use client";

import { useContext } from "react";
import { useStore } from "zustand";

import { ListingStoreContext } from "@/store/provider/listing-store-context";
import type { ListingStore } from "@/types/store/listing";

// Reads the listing store of the surrounding ListingStoreProvider, always through a selector.
export function useListingStore<T>(selector: (state: ListingStore) => T) {
  const store = useContext(ListingStoreContext);
  if (!store) {
    throw new Error(
      "useListingStore must be used inside <ListingStoreProvider>.",
    );
  }
  return useStore(store, selector);
}
