"use client";

import { DialogForm } from "@/components/shared/admin/editor/DialogForm";
import { TextField } from "@/components/shared/form";
import { useJoinCustomer } from "@/hooks/admin/customers/use-join-customer";
import { toLocalPhone } from "@/lib/auth/to-bd-phone";
import { fill } from "@/lib/text/fill";
import type { PrivacyProps } from "@/types/admin/privacy";

// One person with two numbers: the other record's orders come here.
export function JoinCustomer(props: PrivacyProps) {
  const state = useJoinCustomer(props);
  const { customer, ui } = props;
  const { other } = state;
  const t = props.t.join;
  return (
    <DialogForm
      state={state}
      label={t.label}
      title={t.title}
      submit={other ? t.save : t.show}
      danger={other !== null}
      ui={ui}
    >
      {other ? (
        <div className="flex flex-col gap-3 text-sm">
          <p className="font-semibold">
            {fill(t.found, {
              name: other.name,
              phone: toLocalPhone(other.phone),
              orders: other.orders,
            })}
          </p>
          <p>{fill(t.message, { name: customer.name })}</p>
        </div>
      ) : (
        <TextField
          name="phone"
          label={t.phone}
          hint={t.phoneHint}
          type="tel"
          inputMode="tel"
          autoComplete="off"
          required
        />
      )}
    </DialogForm>
  );
}
