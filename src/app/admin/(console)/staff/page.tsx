import { StaffView } from "@/components/pages/admin-staff";
import { adminPageTitle } from "@/lib/admin/admin-page-title";

export const generateMetadata = () => adminPageTitle("staffTitle");

// Staff accounts, Owner only (plan 24 E): dynamic per request.
export default function AdminStaffPage() {
  return <StaffView />;
}
