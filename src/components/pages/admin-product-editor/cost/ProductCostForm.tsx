"use client";

import { DialogForm } from "@/components/shared/admin/editor/DialogForm";
import { MoneyField } from "@/components/shared/form";
import { useProductCost } from "@/hooks/admin/purchasing/use-product-cost";
import type { ProductCostFormProps } from "@/types/components/pages/admin-stock-tools";

// "Change cost", for goods that came without a purchase in this admin.
export function ProductCostForm(props: ProductCostFormProps) {
  const state = useProductCost(props);
  const { ui } = props;
  const c = props.t.cost;
  return (
    <DialogForm
      state={state}
      label={c.edit}
      title={c.edit}
      submit={c.save}
      ui={ui}
    >
      <MoneyField name="cost" label={c.label} hint={c.hint} />
    </DialogForm>
  );
}
