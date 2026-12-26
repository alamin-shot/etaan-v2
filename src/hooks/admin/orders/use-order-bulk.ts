"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

import { useActionKey } from "@/hooks/admin/common/use-action-key";
import { bulkResult } from "@/lib/admin/orders/bulk-result";
import type { OrdersTableProps } from "@/types/components/pages/admin-orders";
import type { OrderBulkState } from "@/types/hooks/admin-order-bulk";
import type { BulkNotice } from "@/types/hooks/admin-products";

const service = () => import("@/services/admin/order-desk");

// One step for several orders. Confirm and pack start at once; shipping asks for the courier and
// every tracking number first. The message says which orders could not follow.
export function useOrderBulk(
  desk: OrdersTableProps["desk"],
  onNotice: (notice: BulkNotice | null) => void,
  onDone: () => void,
): OrderBulkState {
  const router = useRouter();
  const key = useActionKey();
  const [shipping, setShipping] = useState(false);
  const [pending, startTransition] = useTransition();
  const run: OrderBulkState["run"] = (step) =>
    startTransition(async () => {
      if (!desk) return;
      onNotice(null);
      const result = await (await service()).moveOrders(step, key.current());
      key.settle(result);
      setShipping(false);
      if (!result.ok)
        return onNotice({ kind: "error", text: desk.t.bulk.problem });
      onNotice(bulkResult(result.data, desk.t));
      onDone();
      router.refresh();
    });
  return {
    pending,
    shipping,
    run,
    close: () => setShipping(false),
    start: (to, ids) =>
      to === "shipped" ? setShipping(true) : run({ to, ids }),
  };
}
