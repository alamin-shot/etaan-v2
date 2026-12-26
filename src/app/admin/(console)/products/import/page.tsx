import { ProductImportView } from "@/components/pages/admin-product-import";
import { adminPageTitle } from "@/lib/admin/admin-page-title";

export const generateMetadata = () => adminPageTitle("productImportTitle");

// Products from a CSV file (plan 25 M): the lists stream in per request.
export default function AdminProductImportPage() {
  return <ProductImportView />;
}
