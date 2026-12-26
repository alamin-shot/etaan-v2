"use client";

import { useFormContext, useWatch } from "react-hook-form";

import { useOrderQuote } from "./use-order-quote";
import { ORDER_DESK_LIMITS } from "@/constants/admin/order-desk";
import type {
  OrderItemLine,
  OrderNewValues,
} from "@/types/forms/admin-order-desk";
import type { OrderItemsState } from "@/types/hooks/admin-order-desk";

// The items of the surrounding order form: add, change, remove, and their total.
export function useOrderItems(orderId?: string): OrderItemsState {
  const { control, setValue, getFieldState, formState } =
    useFormContext<OrderNewValues>();
  const [lines, kind] = useWatch({ control, name: ["lines", "kind"] });
  const quote = useOrderQuote(orderId);
  const save = (next: OrderItemLine[]) =>
    setValue("lines", next, {
      shouldDirty: true,
      shouldValidate: formState.isSubmitted,
    });
  const problem = getFieldState("lines", formState).error;
  const total = getFieldState("total", formState).error;
  return {
    ...quote,
    lines,
    kind,
    error: problem?.message ?? problem?.root?.message ?? total?.message,
    add: ({ skuId, name, options, image }) => {
      if (lines.some((line) => line.skuId === skuId)) return;
      if (lines.length >= ORDER_DESK_LIMITS.lines) return;
      save([...lines, { skuId, name, options, image, qty: 1 }]);
    },
    setQty: (skuId, qty) =>
      save(
        lines.map((line) => (line.skuId === skuId ? { ...line, qty } : line)),
      ),
    remove: (skuId) => save(lines.filter((line) => line.skuId !== skuId)),
  };
}
