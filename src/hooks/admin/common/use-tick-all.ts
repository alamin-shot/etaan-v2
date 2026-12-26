"use client";

import { useAdminUiStore } from "@/hooks/store/use-admin-ui-store";
import {
  selectSelection,
  selectSetSelection,
} from "@/store/admin/ui/admin-ui-selectors";

// "Select all on this page".
export function useTickAll(ids: readonly string[]) {
  const selection = useAdminUiStore(selectSelection);
  const setSelection = useAdminUiStore(selectSetSelection);
  const all = ids.length > 0 && ids.every((id) => selection.includes(id));
  return { all, toggle: () => setSelection(all ? [] : [...ids]) };
}
