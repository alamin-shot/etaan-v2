"use client";

import { useAdminEditor } from "@/hooks/admin/common/use-admin-editor";
import { loadRoleFormSchema } from "@/lib/admin/form-loaders/roles";
import type { Role, RoleFormProps, RoleFormValues } from "@/types/admin/roles";

const service = () => import("@/services/admin/roles");
const toForm = ({ name, permissions }: Role): RoleFormValues => ({
  name,
  permissions,
});

// The name and the rights of an own role.
export const useRoleForm = ({ role, t, ui }: RoleFormProps) =>
  useAdminEditor({
    initial: toForm(role),
    version: role.version,
    loadSchema: loadRoleFormSchema,
    messages: t.errors,
    save: async (values, { version }) =>
      (await service()).updateRole(role.id, { ...values, version }),
    toForm,
    problems: t.problems,
    fields: { NAME_TAKEN: "name" },
    ui,
  });
