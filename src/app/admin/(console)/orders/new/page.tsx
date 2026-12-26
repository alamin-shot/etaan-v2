import { OrderNewView } from "@/components/pages/admin-order-new";
import { adminPageTitle } from "@/lib/admin/admin-page-title";

export const generateMetadata = () => adminPageTitle("orderNewTitle");

// An order staff write (plan 25 J): dynamic per request.
export default function AdminOrderNewPage({
  searchParams,
}: PageProps<"/admin/orders/new">) {
  return <OrderNewView searchParams={searchParams} />;
}
