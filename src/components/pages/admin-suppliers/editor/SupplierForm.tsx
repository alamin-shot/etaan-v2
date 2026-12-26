"use client";

import { EditorForm } from "@/components/shared/admin/editor/EditorForm";
import { FieldCard } from "@/components/shared/admin/editor/FieldCard";
import {
  CheckboxField,
  TextField,
  TextareaField,
} from "@/components/shared/form";
import { PURCHASE_LIMITS as MAX } from "@/constants/admin/purchasing";
import { useSupplierForm } from "@/hooks/admin/purchasing/use-supplier-form";
import type { SupplierFormProps } from "@/types/components/pages/admin-suppliers";

// Contact details of a supplier.
export function SupplierForm(props: SupplierFormProps) {
  const editor = useSupplierForm(props);
  const { supplier, canSave, ui } = props;
  const s = props.t.supplier;
  return (
    <EditorForm
      editor={editor}
      isNew={supplier === null}
      again
      canSave={canSave}
      ui={ui}
    >
      <FieldCard title={s.contact}>
        <TextField
          name="name"
          label={s.name}
          autoComplete="off"
          maxLength={MAX.name}
          required
        />
        <TextField
          name="phone"
          label={s.phone}
          inputMode="tel"
          autoComplete="off"
          maxLength={MAX.phone}
        />
        <TextField
          name="email"
          label={s.email}
          inputMode="email"
          autoComplete="off"
        />
        <TextareaField
          name="address"
          label={s.address}
          rows={2}
          maxLength={MAX.address}
        />
        <TextareaField
          name="note"
          label={s.note}
          rows={3}
          maxLength={MAX.note}
        />
        <CheckboxField name="active" label={s.active} />
        <p className="text-xs text-fg-muted">{s.activeHint}</p>
      </FieldCard>
    </EditorForm>
  );
}
