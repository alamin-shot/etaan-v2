import { RolesView } from "@/components/pages/admin-roles";
import { adminPageTitle } from "@/lib/admin/admin-page-title";

export const generateMetadata = () => adminPageTitle("rolesTitle");

// Roles (plan 26 E): dynamic per request.
export default function AdminRolesPage() {
  return <RolesView />;
}
