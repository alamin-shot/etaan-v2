"use client";

import { RoleField } from "./RoleField";
import { FormDialog } from "@/components/shared/admin/editor/FormDialog";
import { TextField } from "@/components/shared/form";
import { useStaffInvite } from "@/hooks/admin/staff/use-staff-invite";
import type { StaffInviteDialogProps } from "@/types/components/pages/admin-staff";

// Name, email and role of a new colleague.
export function InviteDialog(props: StaffInviteDialogProps) {
  const { t, ui, roles, open, onClose } = props;
  const invite = useStaffInvite(props);
  return (
    <FormDialog
      open={open}
      onClose={onClose}
      title={t.inviteTitle}
      submit={t.send}
      ui={ui}
      {...invite}
    >
      <p className="text-sm text-fg-muted">{t.inviteHint}</p>
      <TextField
        name="name"
        label={t.fields.name}
        autoComplete="off"
        required
      />
      <TextField
        name="email"
        label={t.fields.email}
        inputMode="email"
        autoComplete="off"
        required
      />
      <RoleField roles={roles} t={t} />
    </FormDialog>
  );
}
