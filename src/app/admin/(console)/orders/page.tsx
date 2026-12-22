import { OrdersView } from "@/components/pages/admin-orders";
import { adminPageTitle } from "@/lib/admin/admin-page-title";

export const generateMetadata = () => adminPageTitle("ordersTitle");

// Orders list (L10): dynamic per request; the list streams into its own hole.
export default function AdminOrdersPage({
  searchParams,
}: PageProps<"/admin/orders">) {
  return <OrdersView searchParams={searchParams} />;
}
