"use client";

import { SelectField } from "@/components/shared/form";
import { useRoleHint } from "@/hooks/admin/staff/use-role-hint";
import type { StaffDialogText } from "@/types/components/pages/admin-staff";

// The role, with what it may do in one line.
export function RoleField({ roles, t }: Pick<StaffDialogText, "roles" | "t">) {
  return (
    <SelectField
      name="role"
      label={t.fields.role}
      placeholder={t.fields.rolePlaceholder}
      hint={useRoleHint(t)}
      options={roles}
      required
    />
  );
}
