import { CustomersView } from "@/components/pages/admin-customers";
import { adminPageTitle } from "@/lib/admin/admin-page-title";

export const generateMetadata = () => adminPageTitle("customersTitle");

// Customers by phone number (plan 24 F): dynamic per request.
export default function AdminCustomersPage({
  searchParams,
}: PageProps<"/admin/customers">) {
  return <CustomersView searchParams={searchParams} />;
}
