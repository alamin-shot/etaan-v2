"use client";

import { useState } from "react";

import { useOrderSave } from "./use-order-save";
import { usePermission } from "@/hooks/admin/common/use-permission";
import { movePermission } from "@/lib/orders/move-permission";
import { nextDelivery } from "@/lib/orders/order-transitions";
import type { OrderActionsProps } from "@/types/components/pages/admin-order";
import type { OrderActionsState } from "@/types/hooks/admin-orders";
import type { DeliveryStep } from "@/types/orders/status";

const service = () => import("@/services/admin/orders");

// The next steps of one order (L11): only those the order allows and this role may take. Confirm
// and pack are saved at once; every other step asks first.
export function useOrderActions({
  order,
  t,
}: Pick<OrderActionsProps, "order" | "t">): OrderActionsState {
  const { pending, error, save } = useOrderSave(t.order);
  const can = usePermission();
  const [dialog, setDialog] = useState<DeliveryStep | null>(null);
  const [asked, setAsked] = useState(false);
  const from = order.status.delivery;
  const close = () => setDialog(null);
  const move: OrderActionsState["move"] = (step) =>
    save(async () => {
      const { moveOrder } = await service();
      return moveOrder(order.id, { ...step, version: order.version });
    }, close);
  return {
    pending,
    error,
    steps: nextDelivery(from).filter((to) => can(movePermission(from, to))),
    dialog,
    asked,
    close,
    move,
    choose: (to) => {
      if (to === "confirmed" || to === "packed") return move({ to });
      setAsked(true);
      setDialog(to);
    },
  };
}
