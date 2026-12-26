import { PurchasesTable } from "./PurchasesTable";
import { FilterBar } from "@/components/shared/admin/list";
import { PURCHASE_STATUSES } from "@/constants/admin/purchasing";
import { listTools } from "@/lib/admin/list/list-tools";
import { parseListParams } from "@/lib/admin/list/parse-list-params";
import { pageData } from "@/lib/admin/page-data";
import { purchasesHref } from "@/lib/admin/purchasing/purchasing-href";
import { supplierOptions } from "@/lib/admin/purchasing/supplier-options";
import { requirePermission } from "@/lib/admin/require-permission";
import { staffData } from "@/lib/admin/staff-data";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import {
  purchaseListSchema,
  purchaseQuerySchema,
} from "@/validations/api/admin/purchase-schemas";
import type { SearchViewProps } from "@/types/components/shared/admin-page";

// Filters and rows for the URL.
export async function PurchasesData({ searchParams }: SearchViewProps) {
  const params = await searchParams;
  const query = parseListParams(purchaseQuerySchema, params);
  const tools = await listTools("purchases", params);
  const [, admin, t, suppliers, result] = await Promise.all([
    requirePermission("purchases.view", purchasesHref(query, query.page)),
    getDictionary("admin"),
    getDictionary("adminPurchasing"),
    supplierOptions(),
    staffData(
      {
        method: "GET",
        path: "/admin/purchases",
        query: { ...query, ...tools?.query },
      },
      purchaseListSchema,
    ),
  ]);
  const list = pageData(result, "Purchases");
  const p = t.purchases;
  return (
    <>
      <FilterBar
        filters={[
          { kind: "search", name: "q", label: p.q },
          {
            kind: "select",
            name: "supplier",
            label: p.supplier,
            options: suppliers,
          },
          {
            kind: "select",
            name: "status",
            label: p.status,
            options: PURCHASE_STATUSES.map((value) => ({
              value,
              label: p.state[value],
            })),
          },
        ]}
        t={admin.list}
      />
      <PurchasesTable
        rows={list.items}
        list={{ list, query, tools }}
        admin={admin}
        t={t}
      />
    </>
  );
}
