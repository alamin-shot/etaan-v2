"use client";

import { PurchaseDetails } from "./PurchaseDetails";
import { PurchaseItems } from "./PurchaseItems";
import { EditorForm } from "@/components/shared/admin/editor/EditorForm";
import { FieldCard } from "@/components/shared/admin/editor/FieldCard";
import { usePurchaseForm } from "@/hooks/admin/purchasing/use-purchase-form";
import type { PurchaseFormProps } from "@/types/components/pages/admin-purchases";

// Supplier and costs beside the items.
export function PurchaseForm(props: PurchaseFormProps) {
  const editor = usePurchaseForm(props);
  const { purchase, canSave, suppliers, addSupplier } = props;
  const { colours, calendar, picker, t, ui } = props;
  return (
    <EditorForm
      editor={editor}
      isNew={purchase === null}
      again
      canSave={canSave}
      draft={{
        name: `purchase-${purchase?.id ?? "new"}`,
        version: purchase?.version ?? 0,
      }}
      ui={ui}
    >
      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-3">
        <div className="min-w-0 xl:col-span-2">
          <FieldCard title={t.form.items} description={t.form.itemsHint}>
            <PurchaseItems colours={colours} picker={picker} t={t} />
          </FieldCard>
        </div>
        <FieldCard title={t.form.details}>
          <PurchaseDetails {...{ suppliers, addSupplier, calendar, t }} />
        </FieldCard>
      </div>
    </EditorForm>
  );
}
