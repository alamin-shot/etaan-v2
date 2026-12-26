import { ProductChangesData } from "./ProductChangesData";
import { ModulePage } from "@/components/shared/admin";
import { productsHref } from "@/lib/admin/products/products-href";
import { getDictionary } from "@/lib/i18n/get-dictionary";

// /admin/products/changes: what was changed in many products at once.
export async function ProductChangesView() {
  const { list: t } = await getDictionary("adminProductChanges");
  return (
    <ModulePage
      title={t.heading}
      description={t.subtitle}
      back={{ href: productsHref({}), label: t.back }}
    >
      <ProductChangesData />
    </ModulePage>
  );
}
