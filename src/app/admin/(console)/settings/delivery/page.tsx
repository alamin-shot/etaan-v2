import { SettingsView } from "@/components/pages/admin-settings";
import { adminPageTitle } from "@/lib/admin/admin-page-title";

export const generateMetadata = () => adminPageTitle("deliveryTitle");

// Delivery fees, days and limits (plan 24 E): dynamic per request.
export default function AdminDeliveryPage() {
  return <SettingsView section="delivery" />;
}
