"use client";

import { DialogForm } from "@/components/shared/admin/editor/DialogForm";
import { CheckboxField, MoneyField, TextField } from "@/components/shared/form";
import { COURIER_LIMITS } from "@/constants/admin/delivery";
import { useCourierForm } from "@/hooks/admin/delivery/use-courier-form";
import { fill } from "@/lib/text/fill";
import type { CourierFormProps } from "@/types/components/pages/admin-delivery";

// "Add courier" and "Edit": the same short form.
export function CourierForm(props: CourierFormProps) {
  const state = useCourierForm(props);
  const { courier, t, ui } = props;
  const { couriers: c, form: f } = t;
  return (
    <DialogForm
      state={state}
      variant={courier ? "outline" : "primary"}
      label={courier ? c.edit : c.new}
      labelNamed={courier && fill(c.editNamed, { name: courier.name })}
      title={courier ? fill(c.editNamed, { name: courier.name }) : c.new}
      submit={f.save}
      ui={ui}
    >
      <TextField
        name="name"
        label={f.name}
        autoComplete="off"
        maxLength={COURIER_LIMITS.name}
      />
      <TextField
        name="phone"
        label={f.phone}
        inputMode="tel"
        autoComplete="off"
        maxLength={COURIER_LIMITS.phone}
      />
      <TextField
        name="trackingLink"
        label={f.link}
        hint={f.linkHint}
        inputMode="url"
        autoComplete="off"
        maxLength={COURIER_LIMITS.link}
      />
      <MoneyField name="inside" label={f.inside} />
      <MoneyField name="outside" label={f.outside} hint={f.feesHint} />
      <CheckboxField name="active" label={f.active} />
      <p className="text-xs text-fg-muted">{f.activeHint}</p>
    </DialogForm>
  );
}
