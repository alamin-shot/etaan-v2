import { SupplierNewData } from "./SupplierNewData";
import { EditorSkeleton, ModulePage } from "@/components/shared/admin";
import { suppliersHref } from "@/lib/admin/purchasing/purchasing-href";
import { getDictionary } from "@/lib/i18n/get-dictionary";

// /admin/suppliers/new
export async function SupplierNewView() {
  const { suppliers: t } = await getDictionary("adminPurchasing");
  return (
    <ModulePage
      title={t.new}
      back={{ href: suppliersHref(), label: t.back }}
      skeleton={<EditorSkeleton />}
      narrow
    >
      <SupplierNewData />
    </ModulePage>
  );
}
