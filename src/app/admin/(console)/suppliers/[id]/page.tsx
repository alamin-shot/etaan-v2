import { SupplierView } from "@/components/pages/admin-suppliers";
import { adminPageTitle } from "@/lib/admin/admin-page-title";

export const generateMetadata = () => adminPageTitle("supplierTitle");

// One supplier (plan 25 M): dynamic per request.
export default function AdminSupplierPage({
  params,
}: PageProps<"/admin/suppliers/[id]">) {
  return <SupplierView params={params} />;
}
