import { ReturnsTable } from "./ReturnsTable";
import { FilterBar } from "@/components/shared/admin/list";
import { RETURN_STATUSES } from "@/constants/admin/returns";
import { listTools } from "@/lib/admin/list/list-tools";
import { parseListParams } from "@/lib/admin/list/parse-list-params";
import { pageData } from "@/lib/admin/page-data";
import { requirePermission } from "@/lib/admin/require-permission";
import { returnsHref } from "@/lib/admin/returns/returns-href";
import { staffData } from "@/lib/admin/staff-data";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import {
  returnListSchema,
  returnQuerySchema,
} from "@/validations/api/admin/return-schemas";
import type { ReturnsViewProps } from "@/types/components/pages/admin-return";

// Filters and rows for the URL.
export async function ReturnsData({ searchParams }: ReturnsViewProps) {
  const params = await searchParams;
  const query = parseListParams(returnQuerySchema, params);
  const tools = await listTools("returns", params);
  const [, admin, t, result] = await Promise.all([
    requirePermission("returns.view", returnsHref(query, query.page)),
    getDictionary("admin"),
    getDictionary("adminReturns"),
    staffData(
      {
        method: "GET",
        path: "/admin/returns",
        query: { ...query, ...tools?.query },
      },
      returnListSchema,
    ),
  ]);
  const list = pageData(result, "Returns");
  return (
    <>
      <FilterBar
        filters={[
          { kind: "search", name: "q", label: t.filters.q },
          {
            kind: "select",
            name: "status",
            label: t.filters.status,
            options: RETURN_STATUSES.map((value) => ({
              value,
              label: t.status[value],
            })),
          },
        ]}
        t={admin.list}
      />
      <ReturnsTable
        list={list}
        query={query}
        tools={tools}
        admin={admin}
        t={t}
      />
    </>
  );
}
