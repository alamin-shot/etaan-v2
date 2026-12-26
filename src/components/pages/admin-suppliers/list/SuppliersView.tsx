import { SuppliersData } from "./SuppliersData";
import { ModulePage } from "@/components/shared/admin";
import { NewButton } from "@/components/shared/admin/NewButton";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { SearchViewProps } from "@/types/components/shared/admin-page";

// /admin/suppliers: who the shop buys from.
export async function SuppliersView({ searchParams }: SearchViewProps) {
  const { suppliers: t } = await getDictionary("adminPurchasing");
  return (
    <ModulePage
      title={t.heading}
      description={t.subtitle}
      actions={
        <NewButton
          href="/admin/suppliers/new"
          label={t.new}
          permission="purchases.create"
        />
      }
    >
      <SuppliersData searchParams={searchParams} />
    </ModulePage>
  );
}
