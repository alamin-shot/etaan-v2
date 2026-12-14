"use client";

import { useSearchStoreBase } from "@/store/search/search-store";
import type { SearchStore } from "@/types/store/search";

// The only way components reach the search store: always through a selector (§10.3–10.4).
export function useSearchStore<T>(selector: (state: SearchStore) => T) {
  return useSearchStoreBase(selector);
}
