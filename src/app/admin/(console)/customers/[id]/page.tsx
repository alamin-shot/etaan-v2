import { CustomerView } from "@/components/pages/admin-customer";
import { adminPageTitle } from "@/lib/admin/admin-page-title";

// The page waits for its data, so an unknown id gets a real 404 instead of a half-drawn page.
export const instant = false;

export const generateMetadata = () => adminPageTitle("customerTitle");

// One customer (plan 24 F): dynamic per request.
export default function AdminCustomerPage({
  params,
}: PageProps<"/admin/customers/[id]">) {
  return <CustomerView params={params} />;
}
