"use client";

import { useAdminUiStore } from "@/hooks/store/use-admin-ui-store";
import {
  selectSelection,
  selectToggleSelected,
} from "@/store/admin/ui/admin-ui-selectors";

// One tick box of a list that is drawn on the server; the ticks live in the admin ui store.
export function useRowTick(id: string) {
  const ticked = useAdminUiStore((state) =>
    selectSelection(state).includes(id),
  );
  const toggle = useAdminUiStore(selectToggleSelected);
  return { ticked, toggle: () => toggle(id) };
}
