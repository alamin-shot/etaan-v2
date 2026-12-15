"use client";

import { useSessionStoreBase } from "@/store/session/session-store";
import type { SessionStore } from "@/types/store/session";

// The only way components reach the session store: always through a selector (§10.3–10.4).
export function useSessionStore<T>(selector: (state: SessionStore) => T) {
  return useSessionStoreBase(selector);
}
