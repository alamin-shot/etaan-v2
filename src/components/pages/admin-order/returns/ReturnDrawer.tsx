"use client";

import { ReturnLineFields } from "./ReturnLineFields";
import {
  Form,
  FormAlert,
  RadioGroupField,
  TextareaField,
} from "@/components/shared/form";
import { Button } from "@/components/ui/button";
import { Drawer } from "@/components/ui/drawer";
import { RETURN_KINDS, RETURN_LIMITS } from "@/constants/admin/returns";
import { useReturnForm } from "@/hooks/admin/returns/use-return-form";
import { fill } from "@/lib/text/fill";
import type { ReturnFormDrawerProps } from "@/types/components/pages/admin-order-returns";

// Return or exchange, which items and why.
export function ReturnDrawer(props: ReturnFormDrawerProps) {
  const { order, lines, colours, reasons, t, ui, open, onClose } = props;
  const { form, action, onSubmit } = useReturnForm(props);
  const c = t.create;
  return (
    <Drawer
      open={open}
      onClose={onClose}
      title={fill(c.title, { number: order.number })}
      closeLabel={ui.confirm.cancel}
      className="md:max-w-xl"
    >
      <Form form={form} onSubmit={onSubmit} className="flex flex-col gap-6">
        <RadioGroupField
          name="kind"
          legend={c.kind}
          options={RETURN_KINDS.map((value) => ({
            value,
            label: t.kind[value],
          }))}
        />
        <fieldset className="flex flex-col gap-4">
          <legend className="mb-3 text-sm font-medium">{c.items}</legend>
          {lines.map((line, index) => (
            <ReturnLineFields
              key={line.lineId}
              line={line}
              index={index}
              colours={colours}
              reasons={reasons}
              t={t}
            />
          ))}
        </fieldset>
        <TextareaField
          name="note"
          label={c.note}
          hint={c.noteHint}
          rows={2}
          maxLength={RETURN_LIMITS.note}
        />
        <p className="text-sm text-fg-muted">{c.fee}</p>
        {action.error ? (
          <FormAlert tone="error">{action.error}</FormAlert>
        ) : null}
        <Button
          type="submit"
          loading={action.pending}
          loadingLabel={ui.editor.saving}
        >
          {c.submit}
        </Button>
      </Form>
    </Drawer>
  );
}
