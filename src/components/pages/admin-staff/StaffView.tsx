import { StaffData } from "./StaffData";
import { HeaderLink, ModulePage } from "@/components/shared/admin";
import { isModuleOn } from "@/lib/admin/modules/is-module-on";
import { ROLES_HREF } from "@/lib/admin/roles/roles-href";
import { getDictionary } from "@/lib/i18n/get-dictionary";

// /admin/staff: everyone who may sign in.
export async function StaffView() {
  const t = await getDictionary("adminStaff");
  return (
    <ModulePage
      title={t.heading}
      description={t.subtitle}
      actions={
        isModuleOn("roles") ? (
          <HeaderLink href={ROLES_HREF}>
            {(await getDictionary("adminRoles")).link}
          </HeaderLink>
        ) : null
      }
    >
      <StaffData />
    </ModulePage>
  );
}
