"use client";

import { useWatch } from "react-hook-form";

import { FieldCard } from "@/components/shared/admin/editor";
import {
  MoneyField,
  RadioGroupField,
  TextField,
} from "@/components/shared/form";
import { DISCOUNT_KINDS } from "@/constants/admin/discounts";
import type { DiscountFieldsProps } from "@/types/components/pages/admin-discount";

// The code and what it gives: a percent, an amount or free delivery.
export function DiscountValue({ locked, t }: DiscountFieldsProps) {
  const kind: unknown = useWatch({ name: "kind" });
  const f = t.fields;
  return (
    <fieldset disabled={locked} className="min-w-0">
      <FieldCard title={t.sections.discount}>
        <TextField
          name="code"
          label={f.code}
          hint={f.codeHint}
          autoComplete="off"
          maxLength={20}
          required
          className="max-w-sm"
        />
        <RadioGroupField
          name="kind"
          legend={f.kind}
          options={DISCOUNT_KINDS.map((value) => ({
            value,
            label: f.kinds[value],
          }))}
        />
        {kind === "percent" ? (
          <div className="grid gap-5 sm:grid-cols-2">
            <TextField
              name="percent"
              label={f.percent}
              hint={f.percentHint}
              inputMode="numeric"
              autoComplete="off"
              suffix="%"
              required
            />
            <MoneyField
              name="maxDiscount"
              label={f.maxDiscount}
              hint={f.maxDiscountHint}
            />
          </div>
        ) : null}
        {kind === "amount" ? (
          <MoneyField name="amount" label={f.amount} required />
        ) : null}
      </FieldCard>
    </fieldset>
  );
}
