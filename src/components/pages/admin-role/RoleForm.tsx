"use client";

import { RoleGrid } from "./RoleGrid";
import { EditorForm, FieldCard } from "@/components/shared/admin/editor";
import { TextField } from "@/components/shared/form";
import { ROLE_NAME_MAX } from "@/constants/admin/role-limits";
import { useRoleForm } from "@/hooks/admin/staff/use-role-form";
import type { RoleFormProps } from "@/types/admin/roles";

export function RoleForm(props: RoleFormProps) {
  const editor = useRoleForm(props);
  const { role, areas, canSave, t, ui } = props;
  return (
    <EditorForm editor={editor} canSave={canSave} ui={ui}>
      {role.builtIn ? null : (
        <FieldCard title={t.name}>
          <TextField
            name="name"
            label={t.name}
            hideLabel
            autoComplete="off"
            maxLength={ROLE_NAME_MAX}
            required
          />
        </FieldCard>
      )}
      <FieldCard
        title={t.rights}
        description={role.builtIn ? t.builtInHint : t.hint}
      >
        <RoleGrid areas={areas} />
      </FieldCard>
    </EditorForm>
  );
}
