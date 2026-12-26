"use client";

import { useMemo } from "react";
import { useForm, useWatch } from "react-hook-form";

import { useAdminAction } from "@/hooks/admin/common/use-admin-action";
import { useDisclosure } from "@/hooks/common/use-disclosure";
import { useLazyZodResolver } from "@/hooks/form/use-lazy-zod-resolver";
import { loadRefundFormSchema } from "@/lib/admin/form-loaders/returns";
import { toBdPhone, toLocalPhone } from "@/lib/auth/to-bd-phone";
import type { ReturnActionsProps } from "@/types/components/pages/admin-return";
import type { RefundFormValues } from "@/types/forms/admin-return";

const service = () => import("@/services/admin/returns");

// Ask for a refund: amount up to what may still be paid back, how, and to which number.
export function useRefundForm({ item, t, ui }: ReturnActionsProps) {
  const { id, version, refundable, customer } = item;
  const dialog = useDisclosure();
  const action = useAdminAction({ problems: t.problems, ui });
  const rules = useMemo(
    () => ({ max: refundable.amount, t: t.errors }),
    [refundable.amount, t.errors],
  );
  const form = useForm<RefundFormValues>({
    resolver: useLazyZodResolver(loadRefundFormSchema, rules),
    defaultValues: {
      amount: refundable.amount,
      method: "",
      number: toLocalPhone(customer.phone),
    },
  });
  const method = useWatch({ control: form.control, name: "method" });
  return {
    dialog,
    action,
    form,
    needsNumber: method === "bkash" || method === "nagad",
    onSubmit: ({ amount, method: way, number }: RefundFormValues) => {
      if (amount === null || way === "") return;
      const to = way === "cash" ? null : toBdPhone(number);
      const body = { amount, method: way, number: to, version };
      action.run(
        async (key) => (await service()).askRefund(id, body, key),
        dialog.onClose,
      );
    },
  };
}
