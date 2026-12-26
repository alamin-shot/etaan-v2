import { BinTable } from "./BinTable";
import { FilterBar } from "@/components/shared/admin/list";
import { ItemProblems } from "@/components/shared/admin/list/tools/ItemProblems";
import { ITEM_KIND_IDS } from "@/constants/admin/items";
import { binHref } from "@/lib/admin/items/bin-href";
import { itemPermission } from "@/lib/admin/items/item-permission";
import { parseListParams } from "@/lib/admin/list/parse-list-params";
import { pageData } from "@/lib/admin/page-data";
import { requirePermission } from "@/lib/admin/require-permission";
import { staffData } from "@/lib/admin/staff-data";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import {
  binListSchema,
  binQuerySchema,
} from "@/validations/api/admin/item-schemas";
import type { SearchViewProps } from "@/types/components/shared/admin-page";

// Filters and rows for the URL; only the kinds this person may delete.
export async function BinData({ searchParams }: SearchViewProps) {
  const query = parseListParams(binQuerySchema, await searchParams);
  const [staff, admin, t, result] = await Promise.all([
    requirePermission("bin.view", binHref(query, query.page)),
    getDictionary("admin"),
    getDictionary("adminTools"),
    staffData({ method: "GET", path: "/admin/bin", query }, binListSchema),
  ]);
  const kinds = ITEM_KIND_IDS.filter((kind) =>
    staff.permissions.includes(itemPermission(kind, "restore")),
  );
  return (
    <>
      <FilterBar
        filters={[
          { kind: "search", name: "q", label: t.bin.q },
          {
            kind: "select",
            name: "kind",
            label: t.bin.kind,
            options: kinds.map((value) => ({
              value,
              label: t.bin.kinds[value],
            })),
          },
        ]}
        t={admin.list}
      />
      <ItemProblems t={t.items} />
      <BinTable
        list={pageData(result, "Bin")}
        query={query}
        admin={admin}
        t={t}
      />
    </>
  );
}
