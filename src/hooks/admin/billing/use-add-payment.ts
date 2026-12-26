"use client";

import { useDialogForm } from "@/hooks/admin/common/use-dialog-form";
import { loadPaymentFormSchema } from "@/lib/admin/form-loaders/billing";
import type { AddPaymentProps } from "@/types/components/pages/admin-order-billing";
import type { PaymentFormValues } from "@/types/forms/admin-billing";

const service = () => import("@/services/admin/billing");

// "Record payment": the open amount is filled in; the key stops a double entry (§18.8).
export function useAddPayment({
  orderId,
  version,
  open,
  t,
  ui,
}: AddPaymentProps) {
  const values: PaymentFormValues = {
    method: "",
    amount: open,
    reference: "",
    note: "",
  };
  return useDialogForm({
    loadSchema: loadPaymentFormSchema,
    messages: t.errors,
    values,
    problems: t.problems,
    ui,
    save: async ({ method, amount, reference, note }, key) =>
      (await service()).addPayment(
        orderId,
        {
          method: method || "cash",
          amount: amount ?? 0,
          reference: reference || null,
          note: note || null,
          version,
        },
        key,
      ),
  });
}
