import { MediaGrid } from "./MediaGrid";
import { FilterBar } from "@/components/shared/admin/list";
import { parseListParams } from "@/lib/admin/list/parse-list-params";
import { mediaHref } from "@/lib/admin/office-href";
import { pageData } from "@/lib/admin/page-data";
import { requirePermission } from "@/lib/admin/require-permission";
import { staffData } from "@/lib/admin/staff-data";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import {
  mediaListSchema,
  mediaQuerySchema,
} from "@/validations/api/admin/media-library-schemas";
import type { SearchViewProps } from "@/types/components/shared/admin-page";

export async function MediaData({ searchParams }: SearchViewProps) {
  const query = parseListParams(mediaQuerySchema, await searchParams);
  const [staff, admin, { media: t }, result] = await Promise.all([
    requirePermission("media.view", mediaHref(query, query.page)),
    getDictionary("admin"),
    getDictionary("adminOffice"),
    staffData({ method: "GET", path: "/admin/media", query }, mediaListSchema),
  ]);
  return (
    <>
      <FilterBar
        filters={[
          { kind: "search", name: "q", label: t.q },
          {
            kind: "select",
            name: "used",
            label: t.used,
            options: [
              { value: "yes", label: t.filters.yes },
              { value: "no", label: t.filters.no },
            ],
          },
        ]}
        t={admin.list}
      />
      <MediaGrid
        list={pageData(result, "Photos")}
        query={query}
        canDelete={staff.permissions.includes("media.delete")}
        admin={admin}
        t={t}
      />
    </>
  );
}
