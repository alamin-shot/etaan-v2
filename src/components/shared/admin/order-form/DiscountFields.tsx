import {
  MoneyField,
  RadioGroupField,
  TextField,
} from "@/components/shared/form";
import {
  ORDER_DESK_LIMITS,
  STAFF_DISCOUNT_KINDS,
} from "@/constants/admin/order-desk";
import type { DiscountFieldsProps } from "@/types/components/pages/admin-order-desk";

// A discount staff give, always with a reason (D-319 Q2).
export function DiscountFields({ kind, t }: DiscountFieldsProps) {
  return (
    <div className="flex flex-col gap-4">
      <RadioGroupField
        name="kind"
        legend={t.legend}
        options={STAFF_DISCOUNT_KINDS.map((value) => ({
          value,
          label: t[value],
        }))}
      />
      {kind === "none" ? null : (
        <div className="grid gap-4 sm:grid-cols-[10rem_1fr]">
          {kind === "percent" ? (
            <TextField
              name="percent"
              label={t.percentLabel}
              inputMode="numeric"
              autoComplete="off"
              maxLength={3}
              suffix="%"
            />
          ) : (
            <MoneyField name="amount" label={t.amountLabel} />
          )}
          <TextField
            name="reason"
            label={t.reason}
            hint={t.reasonHint}
            autoComplete="off"
            maxLength={ORDER_DESK_LIMITS.reason}
          />
        </div>
      )}
    </div>
  );
}
