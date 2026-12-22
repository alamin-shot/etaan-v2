"use client";

import { useConsentStoreBase } from "@/store/consent/consent-store";
import type { ConsentStore } from "@/types/store/consent";

// The only way components reach the consent store: always through a selector (§10.3–10.4).
export function useConsentStore<T>(selector: (state: ConsentStore) => T) {
  return useConsentStoreBase(selector);
}
