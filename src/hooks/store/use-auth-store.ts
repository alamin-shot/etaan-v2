"use client";

import { useContext } from "react";
import { useStore } from "zustand";

import { AuthStoreContext } from "@/store/provider/auth-store-context";
import type { AuthStore } from "@/types/store/auth";

// Reads the auth store of the surrounding AuthStoreProvider, always through a selector.
export function useAuthStore<T>(selector: (state: AuthStore) => T) {
  const store = useContext(AuthStoreContext);
  if (!store) {
    throw new Error("useAuthStore must be used inside <AuthStoreProvider>.");
  }
  return useStore(store, selector);
}
