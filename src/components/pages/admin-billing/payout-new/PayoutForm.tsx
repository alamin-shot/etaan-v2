"use client";

import { PayoutSum } from "./PayoutSum";
import { EditorForm } from "@/components/shared/admin/editor/EditorForm";
import { FieldCard } from "@/components/shared/admin/editor/FieldCard";
import {
  CheckboxField,
  DateField,
  FormAlert,
  MoneyField,
  TextField,
  TextareaField,
} from "@/components/shared/form";
import { BILLING_LIMITS } from "@/constants/admin/billing";
import { usePayoutForm } from "@/hooks/admin/billing/use-payout-form";
import { formatMoney } from "@/lib/money/format-money";
import { fill } from "@/lib/text/fill";
import type { PayoutFormProps } from "@/types/components/pages/admin-billing";

// All parcels start ticked; the sum shows what the courier should have paid.
export function PayoutForm(props: PayoutFormProps) {
  const { parcels, calendar, today, t, ui } = props;
  const { editor, listError } = usePayoutForm(props);
  const p = t.payouts;
  return (
    <EditorForm editor={editor} isNew canSave ui={ui}>
      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-2">
        <FieldCard title={p.pick} description={p.pickHint}>
          {listError ? <FormAlert tone="error">{listError}</FormAlert> : null}
          {parcels.map(({ orderId, number, cash, fee }, index) => (
            <CheckboxField
              key={orderId}
              name={`parcels.${index}.picked`}
              label={fill(p.parcel, {
                number,
                cash: formatMoney(cash.amount),
                fee: formatMoney(fee.amount),
              })}
            />
          ))}
        </FieldCard>
        <FieldCard title={p.form}>
          <PayoutSum parcels={parcels} t={p.sum} />
          <MoneyField name="received" label={p.receivedLabel} />
          <DateField
            name="paidAt"
            label={p.paidAt}
            placeholder={t.payments.date}
            labels={calendar}
            max={today}
          />
          <TextField
            name="reference"
            label={p.referenceLabel}
            hint={p.referenceHint}
            autoComplete="off"
            maxLength={BILLING_LIMITS.reference}
          />
          <TextareaField
            name="note"
            label={p.note}
            rows={2}
            maxLength={BILLING_LIMITS.note}
          />
        </FieldCard>
      </div>
    </EditorForm>
  );
}
