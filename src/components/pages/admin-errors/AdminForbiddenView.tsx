import { ErrorView } from "@/components/shared/error-view";
import { Button } from "@/components/ui/button";
import { roleName } from "@/lib/admin/roles/role-name";
import { requireStaff } from "@/lib/admin/require-staff";
import { ADMIN_HOME } from "@/constants/admin/routes";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { fill } from "@/lib/text/fill";

// Admin 403 (plan 16 §4): names the staff member's role; proxy.ts sends it with status 403.
export async function AdminForbiddenView() {
  const [t, staff] = await Promise.all([
    getDictionary("admin"),
    requireStaff(ADMIN_HOME),
  ]);
  return (
    <ErrorView
      title={t.errors.forbiddenHeading}
      description={fill(t.errors.forbiddenText, {
        role: roleName(staff, t.roles),
      })}
      action={<Button href={ADMIN_HOME}>{t.errors.goToOverview}</Button>}
    />
  );
}
