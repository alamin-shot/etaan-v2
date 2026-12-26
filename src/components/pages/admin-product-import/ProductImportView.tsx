import { ProductImportData } from "./ProductImportData";
import { EditorSkeleton, ModulePage } from "@/components/shared/admin";
import { productsHref } from "@/lib/admin/products/products-href";
import { getDictionary } from "@/lib/i18n/get-dictionary";

// /admin/products/import: check a CSV file, then add its products as drafts.
export async function ProductImportView() {
  const { import: t } = await getDictionary("adminProductTools");
  return (
    <ModulePage
      title={t.heading}
      description={t.subtitle}
      back={{ href: productsHref({}), label: t.back }}
      skeleton={<EditorSkeleton />}
      narrow
    >
      <ProductImportData />
    </ModulePage>
  );
}
