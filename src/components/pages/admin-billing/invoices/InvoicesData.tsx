import { InvoicesTable } from "./InvoicesTable";
import { FilterBar } from "@/components/shared/admin/list";
import { invoicesHref } from "@/lib/admin/billing/billing-href";
import { dayFilters } from "@/lib/admin/list/day-filters";
import { listTools } from "@/lib/admin/list/list-tools";
import { parseListParams } from "@/lib/admin/list/parse-list-params";
import { pageData } from "@/lib/admin/page-data";
import { requirePermission } from "@/lib/admin/require-permission";
import { staffData } from "@/lib/admin/staff-data";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import {
  invoiceListSchema,
  invoiceQuerySchema,
} from "@/validations/api/admin/billing-list-schemas";
import type { SearchViewProps } from "@/types/components/shared/admin-page";

// Filters and rows for the URL.
export async function InvoicesData({ searchParams }: SearchViewProps) {
  const params = await searchParams;
  const query = parseListParams(invoiceQuerySchema, params);
  const tools = await listTools("invoices", params);
  const [staff, admin, t, result] = await Promise.all([
    requirePermission("billing.view", invoicesHref(query, query.page)),
    getDictionary("admin"),
    getDictionary("adminBilling"),
    staffData(
      {
        method: "GET",
        path: "/admin/invoices",
        query: { ...query, ...tools?.query },
      },
      invoiceListSchema,
    ),
  ]);
  return (
    <>
      <FilterBar
        filters={[
          { kind: "search", name: "q", label: t.invoices.q },
          ...dayFilters(admin, t.payments),
        ]}
        t={admin.list}
      />
      <InvoicesTable
        list={pageData(result, "Invoices")}
        query={query}
        tools={tools}
        canPrint={staff.permissions.includes("orders.edit")}
        admin={admin}
        t={t}
      />
    </>
  );
}
