import { ProductChangesView } from "@/components/pages/admin-product-changes";
import { adminPageTitle } from "@/lib/admin/admin-page-title";

export const generateMetadata = () => adminPageTitle("productChangesTitle");

// Changes to many products (plan 26 D): dynamic per request.
export default function AdminProductChangesPage() {
  return <ProductChangesView />;
}
