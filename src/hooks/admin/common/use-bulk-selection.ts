"use client";

import { useEffect, useMemo } from "react";

import { useAdminUiStore } from "@/hooks/store/use-admin-ui-store";
import {
  selectSelection,
  selectSetSelection,
  selectToggleSelected,
} from "@/store/admin/ui/admin-ui-selectors";
import type { BulkSelectionState } from "@/types/hooks/admin-list";

// Ticked rows of the current admin list (plan 17 §1), shared by the table and the bulk bar
// through the admin ui store. A new `resetKey` (another page, filter or sort) starts empty, so a
// bulk action never touches rows the user can no longer see.
export function useBulkSelection(resetKey: string): BulkSelectionState {
  const selection = useAdminUiStore(selectSelection);
  const toggle = useAdminUiStore(selectToggleSelected);
  const setSelection = useAdminUiStore(selectSetSelection);
  useEffect(() => setSelection([]), [resetKey, setSelection]);
  const selected = useMemo(() => new Set(selection), [selection]);
  return {
    selected,
    count: selected.size,
    toggle,
    toggleAll: (ids) => {
      const all = ids.length > 0 && ids.every((id) => selected.has(id));
      setSelection(
        all
          ? selection.filter((id) => !ids.includes(id))
          : [...new Set([...selection, ...ids])],
      );
    },
    clear: () => setSelection([]),
  };
}
