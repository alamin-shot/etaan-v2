import type { SearchStore } from "@/types/store/search";

export const selectSearchOpen = (state: SearchStore) => state.open;

export const selectSearchToggle = (state: SearchStore) => ({
  onOpen: state.openSearch,
  onClose: state.closeSearch,
});

export const selectSuggestions = (state: SearchStore) => ({
  status: state.status,
  query: state.query,
  result: state.result,
});

export const selectSuggestActions = (state: SearchStore) => ({
  startSuggest: state.startSuggest,
  showSuggestions: state.showSuggestions,
  failSuggest: state.failSuggest,
  clearSuggestions: state.clearSuggestions,
});
