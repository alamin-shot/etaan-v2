"use client";

import { EditorForm, FieldCard } from "@/components/shared/admin/editor";
import { TextField } from "@/components/shared/form";
import { useInvoiceForm } from "@/hooks/admin/settings/use-invoice-form";
import type { InvoiceFormProps } from "@/types/components/pages/admin-settings";

// Both are optional: an empty field leaves its line off the invoice.
export function InvoiceForm(props: InvoiceFormProps) {
  const editor = useInvoiceForm(props);
  const { canSave, ui } = props;
  const t = props.t.settings;
  return (
    <EditorForm editor={editor} canSave={canSave} ui={ui}>
      <FieldCard title={t.title} description={t.description}>
        <TextField
          name="bin"
          label={t.bin}
          hint={t.binHint}
          inputMode="numeric"
          autoComplete="off"
          maxLength={13}
        />
        <TextField
          name="vatPercent"
          label={t.vat}
          hint={t.vatHint}
          inputMode="decimal"
          autoComplete="off"
          maxLength={6}
        />
      </FieldCard>
    </EditorForm>
  );
}
