import { OrderView } from "@/components/pages/admin-order";
import { adminPageTitle } from "@/lib/admin/admin-page-title";

// The page waits for its data, so an unknown id gets a real 404 instead of a half-drawn page.
export const instant = false;

export const generateMetadata = () => adminPageTitle("orderTitle");

// One order (L10–L11): dynamic per request.
export default function AdminOrderPage({
  params,
}: PageProps<"/admin/orders/[id]">) {
  return <OrderView params={params} />;
}
