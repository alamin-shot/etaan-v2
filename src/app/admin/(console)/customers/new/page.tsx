import { CustomerNewView } from "@/components/pages/admin-customer";
import { adminPageTitle } from "@/lib/admin/admin-page-title";

export const generateMetadata = () => adminPageTitle("customerNewTitle");

// A customer added by hand (plan 25 N).
export default function AdminCustomerNewPage() {
  return <CustomerNewView />;
}
