import { PayoutsTable } from "./PayoutsTable";
import { FilterBar } from "@/components/shared/admin/list";
import { PAYOUT_STATUSES } from "@/constants/admin/billing";
import { payoutsHref } from "@/lib/admin/billing/billing-href";
import { listTools } from "@/lib/admin/list/list-tools";
import { parseListParams } from "@/lib/admin/list/parse-list-params";
import { courierOptions } from "@/lib/admin/orders/courier-options";
import { pageData } from "@/lib/admin/page-data";
import { requirePermission } from "@/lib/admin/require-permission";
import { staffData } from "@/lib/admin/staff-data";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import {
  payoutListSchema,
  payoutQuerySchema,
} from "@/validations/api/admin/payout-schemas";
import type { SearchViewProps } from "@/types/components/shared/admin-page";

// Filters and rows for the URL.
export async function PayoutsData({ searchParams }: SearchViewProps) {
  const params = await searchParams;
  const query = parseListParams(payoutQuerySchema, params);
  const tools = await listTools("payouts", params);
  const admin = await getDictionary("admin");
  const [, t, couriers, result] = await Promise.all([
    requirePermission("billing.view", payoutsHref(query, query.page)),
    getDictionary("adminBilling"),
    courierOptions(admin, true),
    staffData(
      {
        method: "GET",
        path: "/admin/payouts",
        query: { ...query, ...tools?.query },
      },
      payoutListSchema,
    ),
  ]);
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
          {
            kind: "select",
            name: "status",
            label: p.status,
            options: PAYOUT_STATUSES.map((value) => ({
              value,
              label: p.state[value],
            })),
          },
        ]}
        t={admin.list}
      />
      <PayoutsTable
        list={pageData(result, "Payouts")}
        query={query}
        tools={tools}
        admin={admin}
        t={t}
      />
    </>
  );
}
