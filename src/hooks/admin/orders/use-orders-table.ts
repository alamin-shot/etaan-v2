"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, useTransition } from "react";

import { useOrderBulk } from "./use-order-bulk";
import { useBulkSelection } from "@/hooks/admin/common/use-bulk-selection";
import { usePermission } from "@/hooks/admin/common/use-permission";
import { listView } from "@/lib/admin/list/panel-param";
import { orderBulkActions } from "@/lib/admin/orders/order-bulk-actions";
import { fill } from "@/lib/text/fill";
import type { OrdersTableProps } from "@/types/components/pages/admin-orders";
import type { OrdersTableState } from "@/types/hooks/admin-order-bulk";

const service = () => import("@/services/admin/orders");

// The orders table (plan 22 §4.8): ticked rows, what this role may do with them, and "Mark as
// settled" after a confirm. The ticks go whenever the list view (URL) changes.
export function useOrdersTable({
  rows,
  desk,
  prints,
  t: { orders: t },
}: OrdersTableProps): OrdersTableState {
  const router = useRouter();
  const selection = useBulkSelection(listView(useSearchParams()));
  const can = usePermission();
  const [open, setOpen] = useState(false);
  const [notice, setNotice] = useState<OrdersTableState["notice"]>(null);
  const [pending, startTransition] = useTransition();
  const bulk = useOrderBulk(desk, setNotice, selection.clear);
  const ticked = rows.filter(({ id }) => selection.selected.has(id));
  const ids = ticked.map(({ id }) => id);
  const confirm = () =>
    startTransition(async () => {
      const result = await (await service()).settleOrders({ ids });
      setOpen(false);
      if (!result.ok)
        return setNotice({ kind: "error", text: t.settle.failed });
      const count = result.data.updated.length;
      const text = count ? fill(t.settle.done, { count }) : t.settle.unchanged;
      setNotice({ kind: "done", text });
      selection.clear();
      router.refresh();
    });
  const ask = () => {
    setNotice(null);
    setOpen(true);
  };
  return {
    selection,
    ticked,
    bulk,
    notice,
    actions: orderBulkActions({
      can,
      rows: ticked,
      step: (to) => bulk.start(to, ids),
      settle: ask,
      desk: desk && desk.t,
      prints,
      t,
    }),
    settle: { open, pending, cancel: () => setOpen(false), confirm },
  };
}
