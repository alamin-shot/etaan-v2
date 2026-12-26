"use client";

import { ExchangeField } from "./ExchangeField";
import { CheckboxField, SelectField } from "@/components/shared/form";
import { useReturnLine } from "@/hooks/admin/returns/use-return-line";
import { fill } from "@/lib/text/fill";
import type { ReturnLineFieldsProps } from "@/types/components/pages/admin-order-returns";

// One item: tick it, then how many, why, and for an exchange what goes out instead.
export function ReturnLineFields(props: ReturnLineFieldsProps) {
  const { line, index, t } = props;
  const { locked, picked, exchange } = useReturnLine(index, line.exchangeOnly);
  const c = t.create;
  const name = (field: string) => `lines.${index}.${field}`;
  const label = fill(c.pick, {
    name: line.product.name,
    colour: line.colour.name,
    size: line.size.label,
  });
  return (
    <div className="flex flex-col gap-3 rounded-control border border-border px-4 py-2">
      {locked ? (
        <div className="py-2 text-sm text-fg-muted">
          <p>{label}</p>
          <p>{c.saleItem}</p>
        </div>
      ) : (
        <CheckboxField name={name("picked")} label={label} />
      )}
      {picked && !locked ? (
        <div className="grid gap-4 pb-3 sm:grid-cols-2">
          <SelectField
            name={name("qty")}
            label={c.qty}
            placeholder={c.qty}
            options={Array.from({ length: line.qty }, (_, n) => ({
              value: String(n + 1),
              label: String(n + 1),
            }))}
          />
          <SelectField
            name={name("reason")}
            label={c.reason}
            placeholder={c.reasonPlaceholder}
            options={props.reasons}
          />
          {exchange ? <ExchangeField {...props} /> : null}
        </div>
      ) : null}
    </div>
  );
}
