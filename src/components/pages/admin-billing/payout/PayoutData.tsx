import { ExplainPayout } from "./ExplainPayout";
import { PayoutFacts } from "./PayoutFacts";
import { PayoutParcels } from "./PayoutParcels";
import { payoutHref } from "@/lib/admin/billing/billing-href";
import { pageData } from "@/lib/admin/page-data";
import { requirePermission } from "@/lib/admin/require-permission";
import { staffData } from "@/lib/admin/staff-data";
import { uiText } from "@/lib/admin/ui-text";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { payoutSchema } from "@/validations/api/admin/payout-schemas";
import type { ItemViewProps } from "@/types/components/shared/admin-page";

// The amounts, the explanation (or the button for it) and the parcels.
export async function PayoutData({ params }: ItemViewProps) {
  const { id } = await params;
  const [staff, admin, t, result] = await Promise.all([
    requirePermission("billing.view", payoutHref(id)),
    getDictionary("admin"),
    getDictionary("adminBilling"),
    staffData({ method: "GET", path: `/admin/payouts/${id}` }, payoutSchema),
  ]);
  const payout = pageData(result, "Payout");
  const open = payout.status === "short" || payout.status === "over";
  return (
    <>
      <PayoutFacts payout={payout} t={t}>
        {open && staff.permissions.includes("billing.settle") ? (
          <ExplainPayout
            id={payout.id}
            version={payout.version}
            t={t}
            ui={uiText(admin)}
          />
        ) : null}
      </PayoutFacts>
      <PayoutParcels payout={payout} admin={admin} t={t} />
    </>
  );
}
