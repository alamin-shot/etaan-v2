import { PayoutsData } from "./PayoutsData";
import { BillingFrame } from "@/components/pages/admin-billing/BillingFrame";
import { NewButton } from "@/components/shared/admin/NewButton";
import { payoutNewHref } from "@/lib/admin/billing/billing-href";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { SearchViewProps } from "@/types/components/shared/admin-page";

// /admin/billing/payouts: what each courier paid, and whether it was right.
export async function PayoutsView({ searchParams }: SearchViewProps) {
  const { payouts: t } = await getDictionary("adminBilling");
  return (
    <BillingFrame
      value="payouts"
      actions={
        <NewButton
          href={payoutNewHref()}
          label={t.new}
          permission="billing.settle"
        />
      }
    >
      <PayoutsData searchParams={searchParams} />
    </BillingFrame>
  );
}
