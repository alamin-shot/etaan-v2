"use client";

import { SkuLines } from "@/components/shared/admin/product/SkuLines";
import { MoneyField, TextField } from "@/components/shared/form";
import { usePurchaseSum } from "@/hooks/admin/purchasing/use-purchase-sum";
import { formatMoney } from "@/lib/money/format-money";
import { fill } from "@/lib/text/fill";
import type { PurchaseFieldsProps } from "@/types/components/pages/admin-purchases";

// Pieces and cost per colour and size, with the total so far.
export function PurchaseItems({ colours, picker, t }: PurchaseFieldsProps) {
  const f = t.form;
  const { count, total } = usePurchaseSum();
  return (
    <>
      <SkuLines colours={colours} picker={picker} t={f}>
        {(_, index, name) => (
          <div className="flex gap-3">
            <TextField
              name={`lines.${index}.qty`}
              label={f.qty}
              aria-label={fill(f.qtyNamed, { name })}
              inputMode="numeric"
              autoComplete="off"
              maxLength={5}
              className="w-24"
            />
            <MoneyField
              name={`lines.${index}.cost`}
              label={f.cost}
              aria-label={fill(f.costNamed, { name })}
              className="w-36"
            />
          </div>
        )}
      </SkuLines>
      <p aria-live="polite" className="text-end font-semibold">
        {fill(f.total, { total: formatMoney(total), count })}
      </p>
    </>
  );
}
