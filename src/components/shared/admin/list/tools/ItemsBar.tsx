"use client";

import { BinConfirm } from "./BinConfirm";
import { BulkActionBar } from "@/components/shared/admin/list/BulkActionBar";
import { useItemsBar } from "@/hooks/admin/common/use-items-bar";
import type { ItemsBarProps } from "@/types/components/shared/admin-items";

// The bar while rows are ticked.
export function ItemsBar(props: ItemsBarProps) {
  const { selection, buttons, confirm, pending } = useItemsBar(props);
  const { list, t } = props;
  return (
    <>
      <BulkActionBar
        count={selection.count}
        actions={buttons}
        onClear={selection.clear}
        t={list}
      />
      <BinConfirm
        confirm={confirm}
        count={selection.count}
        pending={pending}
        t={t}
      />
    </>
  );
}
