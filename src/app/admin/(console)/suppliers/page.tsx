import { SuppliersView } from "@/components/pages/admin-suppliers";
import { adminPageTitle } from "@/lib/admin/admin-page-title";

export const generateMetadata = () => adminPageTitle("suppliersTitle");

// Who the shop buys from (plan 25 M): dynamic per request.
export default function AdminSuppliersPage({
  searchParams,
}: PageProps<"/admin/suppliers">) {
  return <SuppliersView searchParams={searchParams} />;
}
