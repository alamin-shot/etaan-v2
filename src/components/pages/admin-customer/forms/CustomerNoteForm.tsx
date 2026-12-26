"use client";

import { Form, FormAlert, TextareaField } from "@/components/shared/form";
import { Button } from "@/components/ui/button";
import { CUSTOMER_LIMITS } from "@/constants/admin/customers";
import { useCustomerNote } from "@/hooks/admin/customers/use-customer-note";
import type { CustomerActionProps } from "@/types/components/pages/admin-customer";

export function CustomerNoteForm(props: CustomerActionProps) {
  const { form, onSubmit, action } = useCustomerNote(props);
  const t = props.t.notes;
  return (
    <Form
      form={form}
      onSubmit={onSubmit}
      className="flex flex-col items-start gap-3"
    >
      <TextareaField
        name="text"
        label={t.label}
        hint={t.hint}
        rows={2}
        maxLength={CUSTOMER_LIMITS.note}
        className="w-full"
      />
      {action.error ? <FormAlert tone="error">{action.error}</FormAlert> : null}
      <Button
        type="submit"
        variant="outline"
        size="sm"
        loading={action.pending}
        loadingLabel={props.ui.editor.saving}
      >
        {t.save}
      </Button>
    </Form>
  );
}
