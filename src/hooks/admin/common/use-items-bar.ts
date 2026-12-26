"use client";

import { useBulkSelection } from "@/hooks/admin/common/use-bulk-selection";
import { useItemActions } from "@/hooks/admin/common/use-item-actions";
import { useDisclosure } from "@/hooks/common/use-disclosure";
import type { ItemsBarProps } from "@/types/components/shared/admin-items";
import type { ItemsBarState } from "@/types/hooks/admin-items";

// Actions on all ticked rows. Deleting many asks first; the bin and "Undo" are there as well.
export function useItemsBar({
  kind,
  actions,
  search,
  t,
}: ItemsBarProps): ItemsBarState {
  const selection = useBulkSelection(search);
  const { pending, run } = useItemActions(kind, t);
  const dialog = useDisclosure();
  const ids = [...selection.selected];
  return {
    selection,
    pending,
    buttons: actions.map((action) => ({
      id: action,
      label: t.actions[action],
      danger: action === "delete",
      onSelect: () =>
        action === "delete" ? dialog.onOpen() : run(action, ids),
    })),
    confirm: {
      open: dialog.open,
      cancel: dialog.onClose,
      accept: () => {
        dialog.onClose();
        run("delete", ids);
      },
    },
  };
}
