import { PurchasesData } from "./PurchasesData";
import { ModulePage } from "@/components/shared/admin";
import { NewButton } from "@/components/shared/admin/NewButton";
import { purchaseNewHref } from "@/lib/admin/purchasing/purchasing-href";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { SearchViewProps } from "@/types/components/shared/admin-page";

// /admin/purchases: goods ordered and received, newest first.
export async function PurchasesView({ searchParams }: SearchViewProps) {
  const { purchases: t } = await getDictionary("adminPurchasing");
  return (
    <ModulePage
      title={t.heading}
      description={t.subtitle}
      actions={
        <NewButton
          href={purchaseNewHref()}
          label={t.new}
          permission="purchases.create"
        />
      }
    >
      <PurchasesData searchParams={searchParams} />
    </ModulePage>
  );
}
