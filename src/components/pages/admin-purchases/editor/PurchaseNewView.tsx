import { PurchaseNewData } from "./PurchaseNewData";
import { EditorSkeleton, ModulePage } from "@/components/shared/admin";
import { purchasesHref } from "@/lib/admin/purchasing/purchasing-href";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { SearchViewProps } from "@/types/components/shared/admin-page";

// /admin/purchases/new, or for one supplier (?supplier=).
export async function PurchaseNewView({ searchParams }: SearchViewProps) {
  const { purchases: t } = await getDictionary("adminPurchasing");
  return (
    <ModulePage
      title={t.new}
      back={{ href: purchasesHref(), label: t.back }}
      skeleton={<EditorSkeleton />}
    >
      <PurchaseNewData searchParams={searchParams} />
    </ModulePage>
  );
}
