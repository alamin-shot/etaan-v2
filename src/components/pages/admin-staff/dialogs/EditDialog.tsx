"use client";

import { RoleField } from "./RoleField";
import { FormDialog } from "@/components/shared/admin/editor/FormDialog";
import { CheckboxField, TextField } from "@/components/shared/form";
import { useStaffEdit } from "@/hooks/admin/staff/use-staff-edit";
import { fill } from "@/lib/text/fill";
import type { StaffEditDialogProps } from "@/types/components/pages/admin-staff";

// Name, role and "may sign in" of one colleague.
export function EditDialog(props: StaffEditDialogProps) {
  const { row, t, ui, roles, open, onClose } = props;
  const edit = useStaffEdit(props);
  return (
    <FormDialog
      open={open}
      onClose={onClose}
      title={fill(t.editTitle, { name: row.name })}
      submit={ui.editor.save}
      ui={ui}
      {...edit}
    >
      <p className="text-sm text-fg-muted">{t.editHint}</p>
      <TextField
        name="name"
        label={t.fields.name}
        autoComplete="off"
        required
      />
      <RoleField roles={roles} t={t} />
      <CheckboxField name="active" label={t.fields.active} />
    </FormDialog>
  );
}
