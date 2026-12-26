import { SettingsView } from "@/components/pages/admin-settings";
import { adminPageTitle } from "@/lib/admin/admin-page-title";

export const generateMetadata = () => adminPageTitle("settingsTitle");

// The shop's own details (plan 24 E): dynamic per request.
export default function AdminSettingsPage() {
  return <SettingsView section="store" />;
}
