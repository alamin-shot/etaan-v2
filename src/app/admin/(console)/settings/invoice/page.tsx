import { SettingsView } from "@/components/pages/admin-settings";
import { adminPageTitle } from "@/lib/admin/admin-page-title";

export const generateMetadata = () => adminPageTitle("invoiceListTitle");

// What invoices say (plan 25 K): dynamic per request.
export default function AdminInvoiceSettingsPage() {
  return <SettingsView section="invoice" />;
}
