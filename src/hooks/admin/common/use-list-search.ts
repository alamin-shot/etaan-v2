"use client";

import { useState } from "react";

import { useDebouncedCallback } from "@/hooks/common/use-debounced-callback";
import type { ListSearchState } from "@/types/hooks/admin-list";

const SEARCH_DELAY_MS = 300;

// A list's search box: the text shows at once, the URL changes after a short pause (§13.4).
export function useListSearch(
  initial: string,
  commit: (value: string) => void,
): ListSearchState {
  const [text, setText] = useState(initial);
  const debounced = useDebouncedCallback(commit, SEARCH_DELAY_MS);
  return {
    text,
    onChange: (event) => {
      setText(event.target.value);
      debounced(event.target.value.trim());
    },
  };
}
