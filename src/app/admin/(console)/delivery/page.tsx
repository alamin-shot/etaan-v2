import { CouriersView } from "@/components/pages/admin-delivery";
import { adminPageTitle } from "@/lib/admin/admin-page-title";

export const generateMetadata = () => adminPageTitle("couriersTitle");

// The couriers (plan 25 L): dynamic per request.
export default function AdminCouriersPage() {
  return <CouriersView />;
}
