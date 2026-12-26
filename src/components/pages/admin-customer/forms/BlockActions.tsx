"use client";

import { ConfirmAction, FormDialog } from "@/components/shared/admin/editor";
import { TextField } from "@/components/shared/form";
import { Button } from "@/components/ui/button";
import { CUSTOMER_LIMITS } from "@/constants/admin/customers";
import { useCustomerBlock } from "@/hooks/admin/customers/use-customer-block";
import { toLocalPhone } from "@/lib/auth/to-bd-phone";
import { fill } from "@/lib/text/fill";
import type { CustomerBlockProps } from "@/types/components/pages/admin-customer";

// "Block this number" asks for a reason; "Allow orders again" only asks once.
export function BlockActions(props: CustomerBlockProps) {
  const { dialog, form, action, onSubmit, unblock } = useCustomerBlock(props);
  const { ui } = props;
  const t = props.t.block;
  const phone = toLocalPhone(props.customer.phone);
  if (props.blocked) {
    return (
      <ConfirmAction
        label={t.unblock}
        title={fill(t.unblockTitle, { phone })}
        message={t.unblockMessage}
        work={unblock}
        problems={{}}
        ui={ui}
      />
    );
  }
  return (
    <>
      <Button size="sm" variant="outline" onClick={dialog.onOpen}>
        {t.block}
      </Button>
      <FormDialog
        open={dialog.open}
        onClose={dialog.onClose}
        title={fill(t.title, { phone })}
        form={form}
        onSubmit={onSubmit}
        action={action}
        submit={t.block}
        danger
        ui={ui}
      >
        <p className="text-sm">{t.message}</p>
        <TextField
          name="text"
          label={t.reason}
          hint={t.reasonHint}
          autoComplete="off"
          maxLength={CUSTOMER_LIMITS.reason}
        />
      </FormDialog>
    </>
  );
}
