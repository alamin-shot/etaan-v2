"use client";

import { FormDialog } from "@/components/shared/admin/editor";
import { MoneyField, SelectField, TextField } from "@/components/shared/form";
import { Button } from "@/components/ui/button";
import { REFUND_METHODS } from "@/constants/admin/returns";
import { useRefundForm } from "@/hooks/admin/returns/use-refund-form";
import { formatMoney } from "@/lib/money/format-money";
import { fill } from "@/lib/text/fill";
import type { ReturnActionsProps } from "@/types/components/pages/admin-return";

// Ask for a refund. It is a record only: staff send the money by hand after the approval.
export function AskRefund(props: ReturnActionsProps) {
  const { item, ui } = props;
  const { dialog, form, action, onSubmit, needsNumber } = useRefundForm(props);
  const t = props.t.refund;
  return (
    <>
      <Button size="sm" variant="outline" onClick={dialog.onOpen}>
        {t.label}
      </Button>
      <FormDialog
        open={dialog.open}
        onClose={dialog.onClose}
        title={fill(t.title, { number: item.number })}
        form={form}
        onSubmit={onSubmit}
        action={action}
        submit={t.submit}
        ui={ui}
      >
        <MoneyField
          name="amount"
          label={t.amount}
          hint={fill(t.max, { amount: formatMoney(item.refundable.amount) })}
        />
        <SelectField
          name="method"
          label={t.method}
          placeholder={t.methodPlaceholder}
          options={REFUND_METHODS.map((value) => ({
            value,
            label: t.methods[value],
          }))}
        />
        {needsNumber ? (
          <TextField
            name="number"
            label={t.number}
            inputMode="tel"
            autoComplete="off"
          />
        ) : null}
        <p className="text-sm text-fg-muted">{t.note}</p>
      </FormDialog>
    </>
  );
}
