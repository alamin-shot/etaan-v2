"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

import { isStaleOrder, orderProblem } from "@/lib/admin/orders/order-problem";
import type { AdminOrderText } from "@/types/components/pages/admin-order";
import type { OrderSaveState } from "@/types/hooks/admin-orders";

// Saves one change of an order. `pending` lasts until the page shows the new state; after a
// "someone else changed it" the page shows the latest order too.
export function useOrderSave(t: AdminOrderText): OrderSaveState {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  return {
    pending,
    error,
    save: (work, done) =>
      startTransition(async () => {
        setError(null);
        const result = await work();
        if (!result.ok) {
          const { code } = result.error;
          setError(orderProblem(code, t.errors));
          if (isStaleOrder(code)) {
            done?.();
            router.refresh();
          }
          return;
        }
        done?.();
        router.refresh();
      }),
  };
}
