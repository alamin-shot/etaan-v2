import { Devices } from "./Devices";
import { PasswordForm } from "./forms/PasswordForm";
import { ProfileForm } from "./forms/ProfileForm";
import { Facts, Panel } from "@/components/shared/admin";
import { roleName } from "@/lib/admin/roles/role-name";
import { pageData } from "@/lib/admin/page-data";
import { requireStaff } from "@/lib/admin/require-staff";
import { staffData } from "@/lib/admin/staff-data";
import { uiText } from "@/lib/admin/ui-text";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { staffSessionsSchema } from "@/validations/api/admin/account-schemas";

// Name, email and role; password; devices.
export async function AccountData() {
  const [staff, admin, { account: t }, sessions] = await Promise.all([
    requireStaff("/admin/account"),
    getDictionary("admin"),
    getDictionary("adminOffice"),
    staffData(
      { method: "GET", path: "/admin/me/sessions" },
      staffSessionsSchema,
    ),
  ]);
  const ui = uiText(admin);
  const p = t.profile;
  return (
    <>
      <Panel id="account-profile" title={p.title} description={p.fixed}>
        <div className="flex flex-col gap-5 p-5">
          <Facts
            items={[
              { label: p.email, value: staff.email },
              { label: p.role, value: roleName(staff, admin.roles) },
            ]}
          />
          <ProfileForm key={staff.name} name={staff.name} t={t} ui={ui} />
        </div>
      </Panel>
      <Panel
        id="account-password"
        title={t.password.title}
        description={t.password.intro}
      >
        <PasswordForm t={t} ui={ui} />
      </Panel>
      <Devices
        sessions={pageData(sessions, "Devices").items}
        today={admin.today}
        t={t}
        ui={ui}
      />
    </>
  );
}
