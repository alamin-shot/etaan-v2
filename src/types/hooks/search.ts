import type { MouseEvent } from "react";

import type { SearchFormState } from "@/types/forms/search";
import type { SearchState } from "@/types/store/search";

export type SuggestionsView = Pick<SearchState, "status" | "query" | "result">;

export type SuggestApi = SuggestionsView & {
  /** Call on every change of the text; waits for a pause, cancels older requests. */
  lookUp: (text: string) => void;
  clear: () => void;
};

export type SearchDialogApi = SearchFormState & {
  open: boolean;
  onClose: () => void;
  suggestions: SuggestionsView;
  onText: (text: string) => void;
  onClear: () => void;
};

export type SearchLauncherApi = {
  open: boolean;
  /** True from the first opening on: the dialog's code is loaded only then. */
  opened: boolean;
  onLinkClick: (event: MouseEvent<HTMLAnchorElement>) => void;
};
