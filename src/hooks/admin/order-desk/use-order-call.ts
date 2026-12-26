"use client";

import { useWatch } from "react-hook-form";

import { useDialogForm } from "@/hooks/admin/common/use-dialog-form";
import { loadOrderCallSchema } from "@/lib/admin/form-loaders/order-desk";
import { fromMoment, toMoment } from "@/lib/date/moment";
import type { OrderCallFormProps } from "@/types/components/pages/admin-order-panels";
import type { OrderCallValues } from "@/types/forms/admin-order-desk";

const service = () => import("@/services/admin/order-desk");
const EMPTY: OrderCallValues = {
  result: "",
  callAt: { ...toMoment(null), time: "10:00" },
  note: "",
};

// "Save call": what happened, and when to try again. "Confirmed" also confirms a new order.
export function useOrderCall({ orderId, t, ui }: OrderCallFormProps) {
  const state = useDialogForm({
    loadSchema: loadOrderCallSchema,
    messages: t.errors,
    values: EMPTY,
    problems: t.problems,
    ui,
    save: async ({ result, callAt, note }) =>
      (await service()).addOrderCall(orderId, {
        result: result || "no_answer",
        callAt: result === "later" ? fromMoment(callAt) : null,
        note,
      }),
  });
  const result = useWatch({ control: state.form.control, name: "result" });
  return { state, later: result === "later" };
}
