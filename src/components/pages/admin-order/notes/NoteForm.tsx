"use client";

import { Form, FormAlert, TextareaField } from "@/components/shared/form";
import { Button } from "@/components/ui/button";
import { ORDER_TEXT_LIMITS } from "@/constants/admin/orders";
import { useNoteForm } from "@/hooks/admin/orders/use-note-form";
import type { NoteFormProps } from "@/types/components/pages/admin-order";

export function NoteForm({ orderId, t }: NoteFormProps) {
  const { form, onSubmit, pending, error } = useNoteForm(orderId, t);
  return (
    <Form
      form={form}
      onSubmit={onSubmit}
      className="flex flex-col items-start gap-3"
    >
      <TextareaField
        name="text"
        label={t.note.label}
        hint={t.note.hint}
        rows={2}
        maxLength={ORDER_TEXT_LIMITS.note}
        className="w-full"
      />
      {error ? <FormAlert tone="error">{error}</FormAlert> : null}
      <Button
        type="submit"
        variant="outline"
        size="sm"
        loading={pending}
        loadingLabel={t.actions.saving}
      >
        {t.note.save}
      </Button>
    </Form>
  );
}
