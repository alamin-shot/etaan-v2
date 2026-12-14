"use client";

import { useEffect, useRef } from "react";
import { useShallow } from "zustand/react/shallow";

import { SEARCH_TEXT_MIN, SUGGEST_DELAY_MS } from "@/constants/search/search";
import { useDebouncedCallback } from "@/hooks/common/use-debounced-callback";
import { useSearchStore } from "@/hooks/store/use-search-store";
import { suggest } from "@/services/search/suggest";
import {
  selectSuggestActions,
  selectSuggestions,
} from "@/store/search/search-selectors";
import type { SuggestApi } from "@/types/hooks/search";
import type { Locale } from "@/types/i18n/locale";

// Suggestions while typing: one request after a pause; a newer text cancels the older request, so
// a slow answer can never replace a newer one.
export function useSuggestions(locale: Locale): SuggestApi {
  const view = useSearchStore(useShallow(selectSuggestions));
  const actions = useSearchStore(useShallow(selectSuggestActions));
  const request = useRef<AbortController>(undefined);
  useEffect(() => () => request.current?.abort(), []);

  const ask = useDebouncedCallback(async (text: string) => {
    if (text.length < SEARCH_TEXT_MIN) return;
    const controller = new AbortController();
    request.current = controller;
    actions.startSuggest();
    const result = await suggest({ locale, q: text }, controller.signal);
    if (controller.signal.aborted) return;
    if (result.ok) actions.showSuggestions(text, result.data);
    else actions.failSuggest();
  }, SUGGEST_DELAY_MS);

  const lookUp = (raw: string) => {
    const text = raw.trim();
    request.current?.abort();
    if (text.length < SEARCH_TEXT_MIN) actions.clearSuggestions();
    ask(text);
  };
  return { ...view, lookUp, clear: () => lookUp("") };
}
