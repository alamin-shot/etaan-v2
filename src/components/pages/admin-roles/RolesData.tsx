import { RoleNew } from "./RoleNew";
import { RolesTable } from "./RolesTable";
import { ItemProblems } from "@/components/shared/admin/list/tools/ItemProblems";
import { allowedActions } from "@/lib/admin/items/item-permission";
import { isModuleOn } from "@/lib/admin/modules/is-module-on";
import { pageData } from "@/lib/admin/page-data";
import { requirePermission } from "@/lib/admin/require-permission";
import { roleOption } from "@/lib/admin/roles/role-option";
import { ROLES_HREF } from "@/lib/admin/roles/roles-href";
import { staffData } from "@/lib/admin/staff-data";
import { uiText } from "@/lib/admin/ui-text";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { roleListSchema } from "@/validations/api/admin/role-schemas";

export async function RolesData() {
  const [{ permissions }, admin, t, { items: text }, result] =
    await Promise.all([
      requirePermission("staff.view", ROLES_HREF),
      getDictionary("admin"),
      getDictionary("adminRoles"),
      getDictionary("adminTools"),
      staffData({ method: "GET", path: "/admin/roles" }, roleListSchema),
    ]);
  const { items } = pageData(result, "Roles");
  return (
    <>
      {permissions.includes("staff.create") ? (
        <div>
          <RoleNew
            // The Owner has everything: nobody else gets that.
            roles={items
              .filter(({ id }) => id !== "owner")
              .map((one) => roleOption(one, admin.roles))}
            t={t}
            ui={uiText(admin)}
          />
        </div>
      ) : null}
      <ItemProblems t={text} />
      <RolesTable
        items={items}
        actions={
          isModuleOn("listTools") ? allowedActions("roles", permissions) : []
        }
        {...{ text, admin, t }}
      />
    </>
  );
}
