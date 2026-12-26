"use client";

import { useRouter } from "next/navigation";

import { useAdminEditor } from "@/hooks/admin/common/use-admin-editor";
import { loadPayoutFormSchema } from "@/lib/admin/form-loaders/billing";
import { payoutHref } from "@/lib/admin/billing/billing-href";
import type { PayoutFormProps } from "@/types/components/pages/admin-billing";
import type { PayoutFormValues } from "@/types/forms/admin-billing";

const service = () => import("@/services/admin/billing");

// Records one payout (Idempotency-Key), then opens it.
export function usePayoutForm({
  courier,
  parcels,
  today,
  t,
  ui,
}: PayoutFormProps) {
  const router = useRouter();
  const initial: PayoutFormValues = {
    paidAt: today,
    received: null,
    reference: "",
    note: "",
    parcels: parcels.map(({ orderId }) => ({ orderId, picked: true })),
  };
  const editor = useAdminEditor({
    initial,
    version: 1,
    loadSchema: loadPayoutFormSchema,
    messages: t.errors,
    save: async ({ parcels: ticks, received, ...values }, { key }) =>
      (await service()).createPayout(
        {
          ...values,
          courier,
          received: received ?? 0,
          orderIds: ticks
            .filter(({ picked }) => picked)
            .map((one) => one.orderId),
        },
        key,
      ),
    toForm: () => initial,
    problems: t.problems,
    onSaved: ({ id }) => router.replace(payoutHref(id)),
    ui,
  });
  const { parcels: list } = editor.form.formState.errors;
  return { editor, listError: list?.message ?? list?.root?.message };
}
