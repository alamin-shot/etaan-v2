import { ProductLabelsView } from "@/components/pages/admin-product-labels";
import { adminPageTitle } from "@/lib/admin/admin-page-title";

export const generateMetadata = () => adminPageTitle("productLabelsTitle");

// Labels for clothes tags, 50 × 30 mm (plan 25 M): dynamic per request, without the console's menu.
export default function AdminProductLabelsPage({
  params,
  searchParams,
}: PageProps<"/admin/products/[id]/labels">) {
  return <ProductLabelsView params={params} searchParams={searchParams} />;
}
