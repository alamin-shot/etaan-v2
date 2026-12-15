"use client";

import { useState } from "react";

import { AuthStoreContext } from "./auth-store-context";
import { createAuthStore } from "@/store/auth/create-auth-store";
import type { AuthStoreProviderProps } from "@/types/store/auth";

// Thin provider (§10.7): useState creates the store once per mount (the one hook allowed here).
export function AuthStoreProvider({ children }: AuthStoreProviderProps) {
  const [store] = useState(createAuthStore);
  return (
    <AuthStoreContext.Provider value={store}>
      {children}
    </AuthStoreContext.Provider>
  );
}
