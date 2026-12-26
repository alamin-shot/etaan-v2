import { RolesData } from "./RolesData";
import { ModulePage } from "@/components/shared/admin";
import { getDictionary } from "@/lib/i18n/get-dictionary";

// /admin/staff/roles: the seven built-in roles and the shop's own.
export async function RolesView() {
  const t = await getDictionary("adminRoles");
  return (
    <ModulePage
      title={t.heading}
      description={t.subtitle}
      back={{ href: "/admin/staff", label: t.back }}
    >
      <RolesData />
    </ModulePage>
  );
}
