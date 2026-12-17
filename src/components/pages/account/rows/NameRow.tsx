"use client";

import { NameForm } from "@/components/pages/account/forms/NameForm";
import { AccountRow } from "@/components/pages/account/sections/AccountRow";
import { FormAlert } from "@/components/shared/form";
import { Button } from "@/components/ui/button";
import { useNameEdit } from "@/hooks/account/use-name-edit";
import type { NameRowProps } from "@/types/components/pages/account";

// Name row (D-247): the name or "Not added", "Edit" → the inline form.
export function NameRow({ t, user }: NameRowProps) {
  const edit = useNameEdit(t, {
    firstName: user.firstName,
    lastName: user.lastName,
  });
  return (
    <AccountRow label={t.accountName} value={user.name || null} t={t}>
      {edit.open ? (
        <NameForm t={t} edit={edit} />
      ) : (
        <Button
          variant="outline"
          size="sm"
          className="self-start"
          onClick={edit.edit}
        >
          {t.edit}
        </Button>
      )}
      {edit.saved && <FormAlert tone="info">{t.nameSaved}</FormAlert>}
    </AccountRow>
  );
}
