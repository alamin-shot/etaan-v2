"use client";

import { AddressFields } from "@/components/features/address";
import { ProblemNote } from "@/components/pages/checkout/sections/ProblemNote";
import { Form } from "@/components/shared/form";
import { Button } from "@/components/ui/button";
import { useAddressForm } from "@/hooks/checkout/use-address-form";
import type { AddressFormProps } from "@/types/components/pages/checkout";

// The address form: the client leaf of screen 1.
export function AddressForm({
  checkoutId,
  defaultValues,
  t,
}: AddressFormProps) {
  const api = useAddressForm(checkoutId, defaultValues, t);
  return (
    <Form
      form={api.form}
      onSubmit={api.onSubmit}
      className="flex flex-col gap-4"
    >
      <AddressFields t={t} districts={api.districts} emailHint={t.emailHint} />
      <ProblemNote problem={api.problem} openBag={t.openBag} />
      <Button
        type="submit"
        size="lg"
        fullWidth
        loading={api.saving}
        loadingLabel={t.saving}
      >
        {t.toPayment}
      </Button>
    </Form>
  );
}
