import { BillingView } from "@/components/pages/admin-billing";
import { adminPageTitle } from "@/lib/admin/admin-page-title";

export const generateMetadata = () => adminPageTitle("billingTitle");

// Money at a glance (plan 25 K): dynamic per request.
export default function AdminBillingPage() {
  return <BillingView />;
}
