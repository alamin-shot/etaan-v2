"use client";

import { AddressFields } from "@/components/features/address";
import { Form, FormAlert } from "@/components/shared/form";
import { Button } from "@/components/ui/button";
import { useOrderContact } from "@/hooks/admin/orders/use-order-contact";
import type { OrderContactProps } from "@/types/components/pages/admin-order";

// The address with "Correct details", which opens the same fields as the checkout.
export function OrderContact({ children, ...props }: OrderContactProps) {
  const { t, tCheckout } = props;
  const api = useOrderContact(props);
  const problem = api.error ? (
    <FormAlert tone="error">{api.error}</FormAlert>
  ) : null;
  if (!api.editing) {
    return (
      <div className="flex flex-col items-start gap-4">
        {children}
        {problem}
        <Button variant="outline" size="sm" onClick={api.edit}>
          {t.contact.edit}
        </Button>
      </div>
    );
  }
  return (
    <Form
      form={api.form}
      onSubmit={api.onSubmit}
      className="flex flex-col gap-4"
    >
      <AddressFields t={tCheckout} districts={api.districts} />
      {problem}
      <div className="flex gap-3">
        <Button
          type="submit"
          size="sm"
          loading={api.pending}
          loadingLabel={t.actions.saving}
        >
          {t.contact.save}
        </Button>
        <Button variant="ghost" size="sm" onClick={api.cancel}>
          {t.contact.cancel}
        </Button>
      </div>
    </Form>
  );
}
