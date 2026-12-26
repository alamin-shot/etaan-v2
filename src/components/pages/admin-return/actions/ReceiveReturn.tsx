"use client";

import { FormDialog } from "@/components/shared/admin/editor";
import { CheckboxField } from "@/components/shared/form";
import { Button } from "@/components/ui/button";
import { useReceiveReturn } from "@/hooks/admin/returns/use-receive-return";
import { fill } from "@/lib/text/fill";
import type { ReturnActionsProps } from "@/types/components/pages/admin-return";

// "Parcel received": nothing goes back into stock unless staff tick it.
export function ReceiveReturn(props: ReturnActionsProps) {
  const { item, ui } = props;
  const { dialog, form, action, onSubmit } = useReceiveReturn(props);
  const t = props.t.receive;
  return (
    <>
      <Button size="sm" onClick={dialog.onOpen}>
        {t.label}
      </Button>
      <FormDialog
        open={dialog.open}
        onClose={dialog.onClose}
        title={t.title}
        form={form}
        onSubmit={onSubmit}
        action={action}
        submit={t.label}
        ui={ui}
      >
        <p className="text-sm text-fg-muted">{t.hint}</p>
        <div>
          {item.lines.map((line, index) => (
            <CheckboxField
              key={line.lineId}
              name={`lines.${index}.restock`}
              label={fill(t.line, {
                name: line.product.name,
                colour: line.colour.name,
                size: line.size.label,
                qty: line.qty,
              })}
            />
          ))}
        </div>
      </FormDialog>
    </>
  );
}
