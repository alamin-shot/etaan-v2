import { UnfinishedTable } from "./UnfinishedTable";
import { FilterBar } from "@/components/shared/admin/list";
import { CHECKOUT_RESULTS } from "@/constants/admin/delivery";
import { unfinishedHref } from "@/lib/admin/delivery/delivery-href";
import { isModuleOn } from "@/lib/admin/modules/is-module-on";
import { parseListParams } from "@/lib/admin/list/parse-list-params";
import { pageData } from "@/lib/admin/page-data";
import { requirePermission } from "@/lib/admin/require-permission";
import { staffData } from "@/lib/admin/staff-data";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import {
  unfinishedListSchema,
  unfinishedQuerySchema,
} from "@/validations/api/admin/unfinished-schemas";
import type { SearchViewProps } from "@/types/components/shared/admin-page";

// Filters and rows for the URL. "Make an order" needs the order desk too.
export async function UnfinishedData({ searchParams }: SearchViewProps) {
  const query = parseListParams(unfinishedQuerySchema, await searchParams);
  const [staff, admin, t, result] = await Promise.all([
    requirePermission("orders.view", unfinishedHref(query, query.page)),
    getDictionary("admin"),
    getDictionary("adminDelivery"),
    staffData(
      { method: "GET", path: "/admin/unfinished-checkouts", query },
      unfinishedListSchema,
    ),
  ]);
  const { unfinished: u } = t;
  return (
    <>
      <FilterBar
        filters={[
          { kind: "search", name: "q", label: u.q },
          {
            kind: "select",
            name: "result",
            label: u.result,
            options: CHECKOUT_RESULTS.map((value) => ({
              value,
              label: u.results[value],
            })),
          },
        ]}
        t={admin.list}
      />
      <UnfinishedTable
        list={pageData(result, "Unfinished checkouts")}
        query={query}
        canOrder={
          isModuleOn("orderDesk") && staff.permissions.includes("orders.create")
        }
        canSave={staff.permissions.includes("orders.notes")}
        admin={admin}
        t={t}
      />
    </>
  );
}
