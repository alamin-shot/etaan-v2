"use client";

import { useUiStoreBase } from "@/store/ui/ui-store";
import type { UiStore } from "@/types/store/ui";

// The only way components reach the ui store: always through a selector (§10.3–10.4).
export function useUiStore<T>(selector: (state: UiStore) => T) {
  return useUiStoreBase(selector);
}
