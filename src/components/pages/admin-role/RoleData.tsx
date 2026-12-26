import { RoleForm } from "./RoleForm";
import { EditorTitle } from "@/components/shared/admin/EditorTitle";
import { pageData } from "@/lib/admin/page-data";
import { requirePermission } from "@/lib/admin/require-permission";
import { roleAreas } from "@/lib/admin/roles/role-areas";
import { roleOption } from "@/lib/admin/roles/role-option";
import { roleHref, ROLES_HREF } from "@/lib/admin/roles/roles-href";
import { staffData } from "@/lib/admin/staff-data";
import { uiText } from "@/lib/admin/ui-text";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { roleSchema } from "@/validations/api/admin/role-schemas";
import type { ItemViewProps } from "@/types/components/shared/admin-page";

// A built-in role to read, an own one to change.
export async function RoleData({ params }: ItemViewProps) {
  const { id } = await params;
  const [staff, admin, t, result] = await Promise.all([
    requirePermission("staff.view", roleHref(id)),
    getDictionary("admin"),
    getDictionary("adminRoles"),
    staffData({ method: "GET", path: `/admin/roles/${id}` }, roleSchema),
  ]);
  const role = pageData(result, "Role");
  return (
    <div className="flex flex-col gap-6">
      <EditorTitle
        backHref={ROLES_HREF}
        backLabel={t.backToRoles}
        title={roleOption(role, admin.roles).label}
      />
      <RoleForm
        key={role.id}
        role={role}
        areas={roleAreas(t)}
        canSave={!role.builtIn && staff.permissions.includes("staff.edit")}
        t={t}
        ui={uiText(admin)}
      />
    </div>
  );
}
