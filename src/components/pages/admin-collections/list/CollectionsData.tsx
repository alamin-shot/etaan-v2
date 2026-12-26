import { CollectionsTable } from "./CollectionsTable";
import { FilterBar } from "@/components/shared/admin/list";
import { listTools } from "@/lib/admin/list/list-tools";
import { parseListParams } from "@/lib/admin/list/parse-list-params";
import { pageData } from "@/lib/admin/page-data";
import { collectionsHref } from "@/lib/admin/products/product-tools-href";
import { requirePermission } from "@/lib/admin/require-permission";
import { staffData } from "@/lib/admin/staff-data";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import {
  collectionListSchema,
  collectionQuerySchema,
} from "@/validations/api/admin/collection-schemas";
import type { SearchViewProps } from "@/types/components/shared/admin-page";

export async function CollectionsData({ searchParams }: SearchViewProps) {
  const params = await searchParams;
  const query = parseListParams(collectionQuerySchema, params);
  const tools = await listTools("collections", params);
  const [, admin, { collections: t }, result] = await Promise.all([
    requirePermission("categories.view", collectionsHref(query, query.page)),
    getDictionary("admin"),
    getDictionary("adminProductTools"),
    staffData(
      {
        method: "GET",
        path: "/admin/collections",
        query: { ...query, ...tools?.query },
      },
      collectionListSchema,
    ),
  ]);
  return (
    <>
      <FilterBar
        filters={[{ kind: "search", name: "q", label: t.q }]}
        t={admin.list}
      />
      <CollectionsTable
        list={pageData(result, "Collections")}
        query={query}
        tools={tools}
        admin={admin}
        t={t}
      />
    </>
  );
}
