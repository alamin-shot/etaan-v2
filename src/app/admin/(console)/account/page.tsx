import { AccountView } from "@/components/pages/admin-account";
import { adminPageTitle } from "@/lib/admin/admin-page-title";

export const generateMetadata = () => adminPageTitle("accountTitle");

// My account (plan 25 N): dynamic per request.
export default function AdminAccountPage() {
  return <AccountView />;
}
