import { create } from "zustand";
import { devtools } from "zustand/middleware";

import type { SearchState, SearchStore } from "@/types/store/search";

const NOTHING = {
  status: "idle",
  query: "",
  result: { products: [], categories: [] },
} satisfies Omit<SearchState, "open">;

// Header search: dialog open + suggestions. Module-level (§10.7): browser only, starts closed and
// empty on server and client, holds no account data and is never saved.
export const useSearchStoreBase = create<SearchStore>()(
  devtools(
    (set) => ({
      open: false,
      ...NOTHING,
      openSearch: () => set({ open: true }, false, "search/open"),
      closeSearch: () => set({ open: false }, false, "search/close"),
      startSuggest: () => set({ status: "loading" }, false, "search/start"),
      showSuggestions: (query, result) =>
        set({ status: "ready", query, result }, false, "search/show"),
      failSuggest: () =>
        set({ ...NOTHING, status: "failed" }, false, "search/fail"),
      clearSuggestions: () => set(NOTHING, false, "search/clear"),
    }),
    { name: "search", enabled: process.env.NODE_ENV === "development" },
  ),
);
