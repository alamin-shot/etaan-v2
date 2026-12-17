"use client";

import { useContext } from "react";
import { useStore } from "zustand";

import { AdminSessionContext } from "@/store/provider/admin-session-context";
import type { AdminSessionStore } from "@/types/store/admin";

// Reads the staff session store of the surrounding AdminSessionProvider, through a selector.
export function useAdminSessionStore<T>(
  selector: (state: AdminSessionStore) => T,
) {
  const store = useContext(AdminSessionContext);
  if (!store) {
    throw new Error(
      "useAdminSessionStore must be used inside <AdminSessionProvider>.",
    );
  }
  return useStore(store, selector);
}
