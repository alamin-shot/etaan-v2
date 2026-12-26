"use client";

import { CustomerFields } from "./CustomerFields";
import { EditorForm } from "@/components/shared/admin/editor/EditorForm";
import { FieldCard } from "@/components/shared/admin/editor/FieldCard";
import { useCustomerNew } from "@/hooks/admin/customers/use-customer-new";
import type { CustomerNewFormProps } from "@/types/components/pages/admin-customer";

export function CustomerNewForm(props: CustomerNewFormProps) {
  const editor = useCustomerNew(props);
  const { t, ui } = props;
  return (
    <EditorForm editor={editor} isNew canSave ui={ui}>
      <FieldCard title={t.form.heading}>
        <CustomerFields withPhone t={t} />
      </FieldCard>
    </EditorForm>
  );
}
