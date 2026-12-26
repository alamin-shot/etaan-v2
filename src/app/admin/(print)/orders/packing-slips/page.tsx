import { OrdersPrintView } from "@/components/pages/admin-order-print";
import { adminPageTitle } from "@/lib/admin/admin-page-title";

export const generateMetadata = () => adminPageTitle("packingSlipsTitle");

// Packing slips of several orders (D-310): dynamic per request, without the console's menu.
export default function AdminPackingSlipsPage({
  searchParams,
}: PageProps<"/admin/orders/packing-slips">) {
  return <OrdersPrintView searchParams={searchParams} kind="packing-slip" />;
}
