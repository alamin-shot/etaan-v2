"use client";

import { AddContactForm } from "@/components/pages/account/forms/AddContactForm";
import { AccountRow } from "@/components/pages/account/sections/AccountRow";
import { FormAlert } from "@/components/shared/form";
import { Button } from "@/components/ui/button";
import { useAddContact } from "@/hooks/account/use-add-contact";
import { toLocalPhone } from "@/lib/auth/to-bd-phone";
import type { ContactRowProps } from "@/types/components/pages/account";

// Phone or email row (D-247): the value with "Verified", or "Not added" with "Add phone/email",
// which opens in place. Changing an existing one arrives with the full account area (M9).
export function ContactRow({ t, channel, value, verified }: ContactRowProps) {
  const add = useAddContact(t, channel);
  const sms = channel === "sms";
  return (
    <AccountRow
      label={sms ? t.accountPhone : t.accountEmail}
      value={value && sms ? toLocalPhone(value) : value}
      verified={verified}
      t={t}
    >
      {!value && add.open && <AddContactForm t={t} add={add} />}
      {!value && !add.open && (
        <Button
          variant="outline"
          size="sm"
          className="self-start"
          onClick={add.start}
        >
          {sms ? t.addPhone : t.addEmail}
        </Button>
      )}
      {add.added && (
        <FormAlert tone="info">{sms ? t.phoneAdded : t.emailAdded}</FormAlert>
      )}
    </AccountRow>
  );
}
