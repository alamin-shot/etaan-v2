import { ArrangeView } from "@/components/pages/admin-arrange";
import { adminPageTitle } from "@/lib/admin/admin-page-title";

export const generateMetadata = () => adminPageTitle("arrangeTitle");

// The order of products inside a category (plan 26 C): dynamic per request.
export default function AdminArrangePage({
  searchParams,
}: PageProps<"/admin/products/arrange">) {
  return <ArrangeView searchParams={searchParams} />;
}
