import { ContactFields } from "./ContactFields";
import { RegionFields } from "./RegionFields";
import { TextareaField, TextField } from "@/components/shared/form";
import { ADDRESS_LIMITS } from "@/constants/checkout/checkout";
import type { AddressFieldsProps } from "@/types/components/features/address";

// Every field of a delivery address (D-081), inside a <Form>: the checkout, and staff correcting an
// order.
export function AddressFields({ t, districts, emailHint }: AddressFieldsProps) {
  return (
    <>
      <ContactFields t={t} emailHint={emailHint} />
      <RegionFields t={t} districts={districts} />
      <TextField
        name="area"
        label={t.area}
        autoComplete="address-level3"
        maxLength={ADDRESS_LIMITS.area}
      />
      <TextField
        name="street"
        label={t.street}
        autoComplete="street-address"
        maxLength={ADDRESS_LIMITS.street}
      />
      <TextareaField
        name="note"
        label={t.note}
        hint={t.noteHint}
        rows={3}
        maxLength={ADDRESS_LIMITS.note}
        showCounter
      />
    </>
  );
}
