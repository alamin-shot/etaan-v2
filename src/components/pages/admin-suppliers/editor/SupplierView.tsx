import { SupplierData } from "./SupplierData";
import { EditorSkeleton, ModulePage } from "@/components/shared/admin";
import { suppliersHref } from "@/lib/admin/purchasing/purchasing-href";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { ItemViewProps } from "@/types/components/shared/admin-page";

// /admin/suppliers/{id}: contact, totals and the last purchases.
export async function SupplierView({ params }: ItemViewProps) {
  const { suppliers: t } = await getDictionary("adminPurchasing");
  return (
    <ModulePage
      title={t.name}
      back={{ href: suppliersHref(), label: t.back }}
      skeleton={<EditorSkeleton />}
    >
      <SupplierData params={params} />
    </ModulePage>
  );
}
