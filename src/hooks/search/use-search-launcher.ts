"use client";

import { useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { useSearchStore } from "@/hooks/store/use-search-store";
import {
  selectSearchOpen,
  selectSearchToggle,
} from "@/store/search/search-selectors";
import type { SearchLauncherApi } from "@/types/hooks/search";

// The header search entry is a link to /search (works without JavaScript, opens in a new tab with
// Ctrl); a plain click opens the dialog instead.
export function useSearchLauncher(): SearchLauncherApi {
  const open = useSearchStore(selectSearchOpen);
  const { onOpen } = useSearchStore(useShallow(selectSearchToggle));
  const [opened, setOpened] = useState(false);
  return {
    open,
    opened,
    onLinkClick: (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }
      event.preventDefault();
      event.currentTarget.focus();
      setOpened(true);
      onOpen();
    },
  };
}
