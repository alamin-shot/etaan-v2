"use client";

import { useAdminUiStore } from "@/hooks/store/use-admin-ui-store";
import {
  selectDensity,
  selectSetDensity,
} from "@/store/admin/ui/admin-ui-selectors";
import type { TableDensityState } from "@/types/hooks/admin-products";

// Row height of admin tables, remembered on this device (admin ui store, persisted).
export function useTableDensity(): TableDensityState {
  return {
    density: useAdminUiStore(selectDensity),
    setDensity: useAdminUiStore(selectSetDensity),
  };
}
