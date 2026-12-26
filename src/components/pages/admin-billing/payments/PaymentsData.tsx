import { PaymentsTable } from "./PaymentsTable";
import { DownloadLink } from "@/components/shared/admin";
import { FilterBar } from "@/components/shared/admin/list";
import { paymentFilters } from "@/lib/admin/billing/payment-filters";
import {
  paymentExportHref,
  paymentsHref,
} from "@/lib/admin/billing/billing-href";
import { listTools } from "@/lib/admin/list/list-tools";
import { parseListParams } from "@/lib/admin/list/parse-list-params";
import { pageData } from "@/lib/admin/page-data";
import { requirePermission } from "@/lib/admin/require-permission";
import { staffData } from "@/lib/admin/staff-data";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import {
  paymentListSchema,
  paymentQuerySchema,
} from "@/validations/api/admin/billing-list-schemas";
import type { SearchViewProps } from "@/types/components/shared/admin-page";

// Filters, the CSV file of what they show, and the rows for the URL.
export async function PaymentsData({ searchParams }: SearchViewProps) {
  const params = await searchParams;
  const query = parseListParams(paymentQuerySchema, params);
  const tools = await listTools("payments", params);
  const [staff, admin, t, result] = await Promise.all([
    requirePermission("billing.view", paymentsHref(query, query.page)),
    getDictionary("admin"),
    getDictionary("adminBilling"),
    staffData(
      {
        method: "GET",
        path: "/admin/payments",
        query: { ...query, ...tools?.query },
      },
      paymentListSchema,
    ),
  ]);
  const list = pageData(result, "Payments");
  return (
    <>
      <FilterBar filters={paymentFilters(admin, t)} t={admin.list} />
      {staff.permissions.includes("billing.export") ? (
        <div className="self-end">
          <DownloadLink href={paymentExportHref(query)}>
            {t.payments.export}
          </DownloadLink>
        </div>
      ) : null}
      <PaymentsTable
        list={list}
        query={query}
        tools={tools}
        admin={admin}
        t={t}
      />
    </>
  );
}
