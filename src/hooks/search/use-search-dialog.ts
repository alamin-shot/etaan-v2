"use client";

import { useShallow } from "zustand/react/shallow";

import { useSearchForm } from "./use-search-form";
import { useSuggestions } from "./use-suggestions";
import { useCloseOnLinkClick } from "@/hooks/navigation/use-close-on-link-click";
import { useSearchStore } from "@/hooks/store/use-search-store";
import {
  selectSearchOpen,
  selectSearchToggle,
} from "@/store/search/search-selectors";
import type { SearchDialogApi } from "@/types/hooks/search";
import type { Locale } from "@/types/i18n/locale";

// Super hook of the header search dialog: open state, form, suggestions.
export function useSearchDialog(
  locale: Locale,
  tooShort: string,
): SearchDialogApi {
  const open = useSearchStore(selectSearchOpen);
  const { onClose } = useSearchStore(useShallow(selectSearchToggle));
  const { status, query, result, lookUp, clear } = useSuggestions(locale);
  const { form, onSubmit } = useSearchForm({
    locale,
    tooShort,
    onSubmitted: onClose,
  });
  useCloseOnLinkClick(open, onClose);
  return {
    open,
    onClose,
    form,
    onSubmit,
    suggestions: { status, query, result },
    onText: lookUp,
    onClear: () => {
      form.reset({ q: "" });
      form.setFocus("q");
      clear();
    },
  };
}
