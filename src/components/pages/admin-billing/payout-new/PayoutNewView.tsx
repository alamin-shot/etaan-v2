import { PayoutNewData } from "./PayoutNewData";
import { EditorSkeleton, ModulePage } from "@/components/shared/admin";
import { payoutsHref } from "@/lib/admin/billing/billing-href";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { SearchViewProps } from "@/types/components/shared/admin-page";

// /admin/billing/payouts/new?courier=: ticks what a courier paid for and writes the amount down.
export async function PayoutNewView({ searchParams }: SearchViewProps) {
  const { payouts: t } = await getDictionary("adminBilling");
  return (
    <ModulePage
      title={t.new}
      back={{ href: payoutsHref(), label: t.back }}
      skeleton={<EditorSkeleton />}
    >
      <PayoutNewData searchParams={searchParams} />
    </ModulePage>
  );
}
