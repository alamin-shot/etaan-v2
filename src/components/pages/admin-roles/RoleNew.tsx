"use client";

import { DialogForm } from "@/components/shared/admin/editor/DialogForm";
import { SelectField, TextField } from "@/components/shared/form";
import { ROLE_NAME_MAX } from "@/constants/admin/role-limits";
import { useRoleNew } from "@/hooks/admin/staff/use-role-new";
import type { RoleNewProps } from "@/types/admin/roles";

export function RoleNew(props: RoleNewProps) {
  const { roles, t, ui } = props;
  return (
    <DialogForm
      state={useRoleNew(props)}
      label={t.new}
      variant="primary"
      title={t.newTitle}
      submit={t.create}
      ui={ui}
    >
      <TextField
        name="name"
        label={t.name}
        autoComplete="off"
        maxLength={ROLE_NAME_MAX}
        required
      />
      <SelectField
        name="from"
        label={t.from}
        placeholder={t.fromPlaceholder}
        options={roles}
        required
      />
    </DialogForm>
  );
}
