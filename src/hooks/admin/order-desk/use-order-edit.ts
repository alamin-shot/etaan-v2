"use client";

import { useForm } from "react-hook-form";

import { useAdminAction } from "@/hooks/admin/common/use-admin-action";
import { useLazyZodResolver } from "@/hooks/form/use-lazy-zod-resolver";
import { loadOrderItemsSchema } from "@/lib/admin/form-loaders/order-desk";
import { orderItemsBody } from "@/lib/admin/orders/order-items";
import type { OrderEditDrawerProps } from "@/types/components/pages/admin-order-desk";
import type { OrderItemsValues } from "@/types/forms/admin-order-desk";
import type { OrderEditState } from "@/types/hooks/admin-order-desk";

const service = () => import("@/services/admin/order-desk");

// Other items, amounts or discount for an order that isn't packed yet.
export function useOrderEdit({
  order,
  initial,
  onClose,
  t,
  ui,
}: OrderEditDrawerProps): OrderEditState {
  const action = useAdminAction({ problems: t.problems, ui });
  const form = useForm<OrderItemsValues>({
    resolver: useLazyZodResolver(loadOrderItemsSchema, t.errors),
    defaultValues: initial,
  });
  return {
    form,
    action,
    onSubmit: (values) =>
      action.run(async () => {
        const body = { ...orderItemsBody(values), version: order.version };
        return (await service()).updateOrderLines(order.id, body);
      }, onClose),
  };
}
