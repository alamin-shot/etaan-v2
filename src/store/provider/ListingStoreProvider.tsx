"use client";

import { useState } from "react";

import { ListingStoreContext } from "./listing-store-context";
import { createListingStore } from "@/store/listing/create-listing-store";
import type { ListingStoreProviderProps } from "@/types/store/listing-provider";

// Thin per-view provider (§10.7). useState creates the store once per mount, as in the Zustand
// Next.js guide (the one hook allowed here). The server gives it a new `key` for every new view.
export function ListingStoreProvider({
  init,
  children,
}: ListingStoreProviderProps) {
  const [store] = useState(() => createListingStore(init));
  return (
    <ListingStoreContext.Provider value={store}>
      {children}
    </ListingStoreContext.Provider>
  );
}
