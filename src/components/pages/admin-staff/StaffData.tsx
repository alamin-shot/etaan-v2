import { InviteButton } from "./actions/InviteButton";
import { StaffTable } from "./StaffTable";
import { pageData } from "@/lib/admin/page-data";
import { staffRoleOptions } from "@/lib/admin/roles/staff-role-options";
import { requirePermission } from "@/lib/admin/require-permission";
import { staffData } from "@/lib/admin/staff-data";
import { isModuleOn } from "@/lib/admin/modules/is-module-on";
import { uiText } from "@/lib/admin/ui-text";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { staffListSchema } from "@/validations/api/admin/staff-account-schemas";

// The accounts; the permission check and the data load side by side.
export async function StaffData() {
  const [, admin, t, result] = await Promise.all([
    requirePermission("staff.view", "/admin/staff"),
    getDictionary("admin"),
    getDictionary("adminStaff"),
    staffData({ method: "GET", path: "/admin/staff" }, staffListSchema),
  ]);
  const { items } = pageData(result, "Staff");
  const roles = await staffRoleOptions(admin.roles);
  const text = {
    t,
    ui: uiText(admin),
    roles,
    canRemove: isModuleOn("listTools"),
  };
  return (
    <>
      <div className="sm:self-end">
        <InviteButton {...text} />
      </div>
      <StaffTable rows={items} admin={admin} text={text} />
    </>
  );
}
