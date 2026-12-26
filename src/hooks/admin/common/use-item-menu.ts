"use client";

import { useRouter } from "next/navigation";

import { ITEM_ACTIONS } from "@/constants/admin/items";
import { useItemActions } from "@/hooks/admin/common/use-item-actions";
import { useRowMenu } from "@/hooks/common/use-row-menu";
import { itemHref } from "@/lib/admin/items/item-href";
import { itemMenu } from "@/lib/admin/items/item-menu";
import type { ItemMenuProps } from "@/types/components/shared/admin-items";
import type { ItemMenuState } from "@/types/hooks/admin-items";

// The ⋯ menu of one row: its page, and what this person may do with it.
export function useItemMenu(props: ItemMenuProps): ItemMenuState {
  const { kind, row, t } = props;
  const router = useRouter();
  const menu = useRowMenu<string>();
  const { pending, run } = useItemActions(kind, t);
  return {
    menu,
    pending,
    items: itemMenu(props),
    choose: (id) => {
      menu.closeAndReturn();
      const href = id === "open" ? itemHref(kind, row.id) : null;
      if (href) return router.push(href);
      const action = ITEM_ACTIONS.find((one) => one === id);
      if (action) run(action, [row.id]);
    },
  };
}
