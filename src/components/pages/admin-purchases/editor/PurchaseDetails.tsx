"use client";

import { DateField, MoneyField, TextareaField } from "@/components/shared/form";
import { SelectWithAdd } from "@/components/shared/admin/quick-add/SelectWithAdd";
import { PURCHASE_LIMITS } from "@/constants/admin/purchasing";
import type { PurchaseDetailsProps } from "@/types/components/pages/admin-purchases";

export function PurchaseDetails({
  suppliers,
  addSupplier,
  calendar,
  t,
}: PurchaseDetailsProps) {
  const f = t.form;
  return (
    <>
      <SelectWithAdd
        name="supplierId"
        label={f.supplier}
        placeholder={suppliers.length ? f.supplierPlaceholder : f.noSuppliers}
        options={suppliers}
        add={addSupplier}
      />
      <DateField
        name="date"
        label={f.date}
        placeholder={f.datePlaceholder}
        labels={calendar}
      />
      <MoneyField name="extraCost" label={f.extra} hint={f.extraHint} />
      <TextareaField
        name="note"
        label={f.note}
        rows={3}
        maxLength={PURCHASE_LIMITS.note}
      />
    </>
  );
}
