import { PurchaseData } from "./PurchaseData";
import { EditorSkeleton, ModulePage } from "@/components/shared/admin";
import { purchasesHref } from "@/lib/admin/purchasing/purchasing-href";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { ItemViewProps } from "@/types/components/shared/admin-page";

// /admin/purchases/{id}: change it until the goods arrive, then receive it.
export async function PurchaseView({ params }: ItemViewProps) {
  const { purchases: t } = await getDictionary("adminPurchasing");
  return (
    <ModulePage
      title={t.number}
      back={{ href: purchasesHref(), label: t.back }}
      skeleton={<EditorSkeleton />}
    >
      <PurchaseData params={params} />
    </ModulePage>
  );
}
