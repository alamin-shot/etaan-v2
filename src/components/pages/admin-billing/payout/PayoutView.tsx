import { PayoutData } from "./PayoutData";
import { EditorSkeleton, ModulePage } from "@/components/shared/admin";
import { payoutsHref } from "@/lib/admin/billing/billing-href";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { ItemViewProps } from "@/types/components/shared/admin-page";

// /admin/billing/payouts/{id}: the parcels of one payout, and why it differed.
export async function PayoutView({ params }: ItemViewProps) {
  const { payouts: t } = await getDictionary("adminBilling");
  return (
    <ModulePage
      title={t.facts}
      back={{ href: payoutsHref(), label: t.back }}
      skeleton={<EditorSkeleton />}
    >
      <PayoutData params={params} />
    </ModulePage>
  );
}
