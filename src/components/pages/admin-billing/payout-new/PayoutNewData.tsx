import { PayoutForm } from "./PayoutForm";
import { FilterBar } from "@/components/shared/admin/list";
import { payoutNewHref } from "@/lib/admin/billing/billing-href";
import { calendarLabels } from "@/lib/admin/calendar-labels";
import { parseListParams } from "@/lib/admin/list/parse-list-params";
import { courierOptions } from "@/lib/admin/orders/courier-options";
import { pageData } from "@/lib/admin/page-data";
import { requirePermission } from "@/lib/admin/require-permission";
import { staffData } from "@/lib/admin/staff-data";
import { uiText } from "@/lib/admin/ui-text";
import { todayInDhaka } from "@/lib/date/iso-date";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import {
  openParcelsSchema,
  payoutCourierSchema,
} from "@/validations/api/admin/payout-schemas";
import type { SearchViewProps } from "@/types/components/shared/admin-page";

const PATH = "/admin/payouts/open-parcels";

// The courier comes from the URL; its delivered parcels without a payout are the form.
export async function PayoutNewData({ searchParams }: SearchViewProps) {
  const { courier } = parseListParams(payoutCourierSchema, await searchParams);
  await requirePermission("billing.settle", payoutNewHref(courier));
  const admin = await getDictionary("admin");
  const [t, couriers, result] = await Promise.all([
    getDictionary("adminBilling"),
    courierOptions(admin, true),
    courier
      ? staffData(
          { method: "GET", path: PATH, query: { courier } },
          openParcelsSchema,
        )
      : null,
  ]);
  const parcels = result ? pageData(result, "Parcels").items : [];
  const p = t.payouts;
  return (
    <>
      <FilterBar
        filters={[
          {
            kind: "select",
            name: "courier",
            label: p.courier,
            options: couriers,
          },
        ]}
        t={admin.list}
      />
      {courier && parcels.length ? (
        <PayoutForm
          key={courier}
          courier={courier}
          parcels={parcels}
          calendar={calendarLabels(admin)}
          today={todayInDhaka()}
          t={t}
          ui={uiText(admin)}
        />
      ) : (
        <p className="text-sm text-fg-muted">
          {courier ? p.noParcels : p.chooseCourier}
        </p>
      )}
    </>
  );
}
