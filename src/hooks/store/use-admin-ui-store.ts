"use client";

import { useAdminUiStoreBase } from "@/store/admin/ui/admin-ui-store";
import type { AdminUiStore } from "@/types/store/admin";

// The only way components reach the admin ui store: always through a selector (§10.3–10.4).
export function useAdminUiStore<T>(selector: (state: AdminUiStore) => T) {
  return useAdminUiStoreBase(selector);
}
