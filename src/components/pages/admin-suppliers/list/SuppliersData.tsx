import { SuppliersTable } from "./SuppliersTable";
import { FilterBar } from "@/components/shared/admin/list";
import { listTools } from "@/lib/admin/list/list-tools";
import { parseListParams } from "@/lib/admin/list/parse-list-params";
import { pageData } from "@/lib/admin/page-data";
import { suppliersHref } from "@/lib/admin/purchasing/purchasing-href";
import { requirePermission } from "@/lib/admin/require-permission";
import { staffData } from "@/lib/admin/staff-data";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import {
  supplierListSchema,
  supplierQuerySchema,
} from "@/validations/api/admin/supplier-schemas";
import type { SearchViewProps } from "@/types/components/shared/admin-page";

// Search and rows for the URL.
export async function SuppliersData({ searchParams }: SearchViewProps) {
  const params = await searchParams;
  const query = parseListParams(supplierQuerySchema, params);
  const tools = await listTools("suppliers", params);
  const [, admin, t, result] = await Promise.all([
    requirePermission("purchases.view", suppliersHref(query, query.page)),
    getDictionary("admin"),
    getDictionary("adminPurchasing"),
    staffData(
      {
        method: "GET",
        path: "/admin/suppliers",
        query: { ...query, ...tools?.query },
      },
      supplierListSchema,
    ),
  ]);
  return (
    <>
      <FilterBar
        filters={[{ kind: "search", name: "q", label: t.suppliers.q }]}
        t={admin.list}
      />
      <SuppliersTable
        list={pageData(result, "Suppliers")}
        query={query}
        tools={tools}
        admin={admin}
        t={t}
      />
    </>
  );
}
