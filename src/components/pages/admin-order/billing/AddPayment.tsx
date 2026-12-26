"use client";

import { DialogForm } from "@/components/shared/admin/editor/DialogForm";
import {
  MoneyField,
  SelectField,
  TextField,
  TextareaField,
} from "@/components/shared/form";
import { BILLING_LIMITS, STAFF_PAYMENT_WAYS } from "@/constants/admin/billing";
import { useAddPayment } from "@/hooks/admin/billing/use-add-payment";
import type { AddPaymentProps } from "@/types/components/pages/admin-order-billing";

// Money staff already have: an advance, or cash in the shop.
export function AddPayment(props: AddPaymentProps) {
  const state = useAddPayment(props);
  const { t, ui } = props;
  const o = t.order;
  return (
    <DialogForm
      state={state}
      label={o.add}
      title={o.add}
      submit={o.add}
      ui={ui}
    >
      <p className="text-sm text-fg-muted">{o.addHint}</p>
      <SelectField
        name="method"
        label={o.method}
        placeholder={o.methodPlaceholder}
        options={STAFF_PAYMENT_WAYS.map((value) => ({
          value,
          label: t.way[value],
        }))}
      />
      <MoneyField name="amount" label={o.amount} />
      <TextField
        name="reference"
        label={o.reference}
        hint={o.referenceHint}
        autoComplete="off"
        maxLength={BILLING_LIMITS.reference}
      />
      <TextareaField
        name="note"
        label={o.note}
        rows={2}
        maxLength={BILLING_LIMITS.note}
      />
    </DialogForm>
  );
}
