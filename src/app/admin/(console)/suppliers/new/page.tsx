import { SupplierNewView } from "@/components/pages/admin-suppliers";
import { adminPageTitle } from "@/lib/admin/admin-page-title";

export const generateMetadata = () => adminPageTitle("supplierNewTitle");

// A new supplier (plan 25 M): dynamic per request.
export default function AdminSupplierNewPage() {
  return <SupplierNewView />;
}
