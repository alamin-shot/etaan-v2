"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, useTransition } from "react";

import { useBulkSelection } from "@/hooks/admin/common/use-bulk-selection";
import { usePermission } from "@/hooks/admin/common/use-permission";
import { fill } from "@/lib/text/fill";
import type { AdminMessages } from "@/types/forms/admin";
import type { OrdersTableState } from "@/types/hooks/admin-orders";

const service = () => import("@/services/admin/orders");

// The orders table (plan 22 §4.8): ticked rows and "Mark as settled" after a confirm. The ticks go
// whenever the list view (URL) changes.
export function useOrdersTable(t: AdminMessages["orders"]): OrdersTableState {
  const router = useRouter();
  const selection = useBulkSelection(useSearchParams().toString());
  const can = usePermission();
  const [open, setOpen] = useState(false);
  const [notice, setNotice] = useState<OrdersTableState["notice"]>(null);
  const [pending, startTransition] = useTransition();
  const confirm = () =>
    startTransition(async () => {
      const ids = [...selection.selected];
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
  return {
    selection,
    notice,
    settle: {
      allowed: can("orders.settle"),
      open,
      pending,
      ask: () => {
        setNotice(null);
        setOpen(true);
      },
      cancel: () => setOpen(false),
      confirm,
    },
  };
}
