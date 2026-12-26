"use client";

import { CustomerFields } from "./CustomerFields";
import { DialogForm } from "@/components/shared/admin/editor/DialogForm";
import { useCustomerEdit } from "@/hooks/admin/customers/use-customer-edit";
import type { CustomerEditProps } from "@/types/components/pages/admin-customer";

// Name, email and tags of a customer.
export function CustomerEdit(props: CustomerEditProps) {
  const state = useCustomerEdit(props);
  const { t, ui } = props;
  const f = t.form;
  return (
    <DialogForm
      state={state}
      label={f.edit}
      title={f.editTitle}
      submit={f.save}
      ui={ui}
    >
      <CustomerFields t={t} />
    </DialogForm>
  );
}
