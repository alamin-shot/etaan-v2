import type { SuggestResult } from "@/types/api/search";

export type SuggestStatus = "idle" | "loading" | "ready" | "failed";

export type SearchState = {
  open: boolean;
  status: SuggestStatus;
  /** The text the shown suggestions belong to. */
  query: string;
  result: SuggestResult;
};

export type SearchActions = {
  openSearch: () => void;
  closeSearch: () => void;
  startSuggest: () => void;
  showSuggestions: (query: string, result: SuggestResult) => void;
  failSuggest: () => void;
  clearSuggestions: () => void;
};

export type SearchStore = SearchState & SearchActions;
