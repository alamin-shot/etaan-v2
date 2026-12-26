"use client";

import { ZoneFields } from "./ZoneFields";
import { EditorForm, FieldCard } from "@/components/shared/admin/editor";
import { MoneyField } from "@/components/shared/form";
import { useDeliveryForm } from "@/hooks/admin/settings/use-delivery-form";
import type { DeliveryFormProps } from "@/types/components/pages/admin-settings";

// Both delivery zones, free delivery and the cash limit.
export function DeliveryForm(props: DeliveryFormProps) {
  const editor = useDeliveryForm(props);
  const t = props.t.delivery;
  return (
    <EditorForm editor={editor} canSave={props.canSave} ui={props.ui}>
      {props.delivery.zones.map(({ id }, index) => (
        <ZoneFields key={id} id={id} index={index} t={t} />
      ))}
      <FieldCard title={t.limits}>
        <MoneyField
          name="freeShippingThreshold"
          label={t.freeShippingThreshold}
          hint={t.freeHint}
          required
        />
        <MoneyField
          name="codMaxAmount"
          label={t.codMaxAmount}
          hint={t.codHint}
          required
        />
      </FieldCard>
    </EditorForm>
  );
}
