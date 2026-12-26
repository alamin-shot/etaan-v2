"use client";

import { useItemActions } from "@/hooks/admin/common/use-item-actions";
import { useDisclosure } from "@/hooks/common/use-disclosure";
import type { ItemsText } from "@/types/admin/items";
import type { ProductsBinState } from "@/types/hooks/admin-products";

// Deleting products into the bin (plan 26 B): one at once with "Undo", several after a question.
export function useProductsBin(
  t: ItemsText,
  ids: readonly string[],
): ProductsBinState {
  const { pending, run } = useItemActions("products", t);
  const dialog = useDisclosure();
  return {
    pending,
    remove: (id) => run("delete", [id]),
    ask: dialog.onOpen,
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
