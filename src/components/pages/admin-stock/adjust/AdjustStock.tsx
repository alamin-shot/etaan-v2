"use client";

import { AdjustFields } from "./AdjustFields";
import { FormDialog } from "@/components/shared/admin/editor";
import { SkuLines } from "@/components/shared/admin/product/SkuLines";
import { TextareaField, TextField } from "@/components/shared/form";
import { Button } from "@/components/ui/button";
import { PURCHASE_LIMITS } from "@/constants/admin/purchasing";
import { useStockAdjust } from "@/hooks/admin/purchasing/use-stock-adjust";
import { fill } from "@/lib/text/fill";
import type { AdjustStockProps } from "@/types/components/pages/admin-stock-tools";

// The button and its dialog: reason, items with their pieces, note (plan 27).
export function AdjustStock(props: AdjustStockProps) {
  const { dialog, action, form, open, onSubmit } = useStockAdjust(props);
  const { colours, picker, t, ui } = props;
  const a = t.adjust;
  return (
    <>
      <Button variant="outline" size="sm" className="w-fit" onClick={open}>
        {a.open}
      </Button>
      <FormDialog
        open={dialog.open}
        onClose={dialog.onClose}
        title={a.title}
        form={form}
        onSubmit={onSubmit}
        action={action}
        submit={a.save}
        ui={ui}
      >
        <p className="text-sm text-fg-muted">{a.hint}</p>
        <AdjustFields t={t} />
        <SkuLines colours={colours} picker={picker} t={t.form}>
          {(line, index, name) => (
            <TextField
              name={`lines.${index}.qty`}
              label={a.pieces}
              aria-label={fill(a.piecesNamed, { name })}
              hint={fill(a.now, { count: line.stock })}
              inputMode="numeric"
              autoComplete="off"
              maxLength={5}
              className="w-32"
            />
          )}
        </SkuLines>
        <TextareaField
          name="note"
          label={a.note}
          hint={a.noteHint}
          rows={2}
          maxLength={PURCHASE_LIMITS.note}
        />
      </FormDialog>
    </>
  );
}
