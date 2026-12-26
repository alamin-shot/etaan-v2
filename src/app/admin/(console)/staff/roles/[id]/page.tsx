import { RoleView } from "@/components/pages/admin-role";
import { adminPageTitle } from "@/lib/admin/admin-page-title";
import type { ItemViewProps } from "@/types/components/shared/admin-page";

export const generateMetadata = () => adminPageTitle("roleTitle");

// One role (plan 26 E): dynamic per request.
export default function AdminRolePage({ params }: ItemViewProps) {
  return <RoleView params={params} />;
}
