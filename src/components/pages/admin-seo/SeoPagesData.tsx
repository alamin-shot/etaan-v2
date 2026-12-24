import { SeoFilters } from "./SeoFilters";
import { SeoPagesTable } from "./SeoPagesTable";
import { ListEmpty } from "@/components/shared/admin/list";
import { Button } from "@/components/ui/button";
import { parseListParams } from "@/lib/admin/list/parse-list-params";
import { requirePermission } from "@/lib/admin/require-permission";
import { filterSeoRows, seoListRows } from "@/lib/admin/seo/seo-list-rows";
import { staffData } from "@/lib/admin/staff-data";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { seoListQuerySchema } from "@/validations/admin/seo-list-query-schema";
import { adminCategoryListSchema } from "@/validations/api/admin/category-schemas";
import { adminPageSeoListSchema } from "@/validations/api/admin/page-seo-schemas";
import type { SeoViewProps } from "@/types/components/pages/admin-seo";

// Pages and categories with their search titles, for the filters in the URL. Everything loads side
// by side with the permission check (D-275); every role with SEO may also view categories.
export async function SeoPagesData({ searchParams }: SeoViewProps) {
  const query = parseListParams(seoListQuerySchema, await searchParams);
  const [, t, pages, categories] = await Promise.all([
    requirePermission("seo.view", "/admin/seo"),
    getDictionary("admin"),
    staffData(
      { method: "GET", path: "/admin/seo/pages" },
      adminPageSeoListSchema,
    ),
    staffData(
      { method: "GET", path: "/admin/categories" },
      adminCategoryListSchema,
    ),
  ]);
  if (!pages.ok) throw new Error(`Page SEO failed: ${pages.error.code}`);
  if (!categories.ok)
    throw new Error(`Categories failed: ${categories.error.code}`);
  const all = seoListRows(pages.data.items, categories.data.items, t.seo.names);
  const rows = filterSeoRows(all, query);
  const unknown = all.some((row) => row.title === undefined);
  return (
    <>
      <SeoFilters t={t} />
      {query.text && unknown ? (
        <p className="text-sm text-fg-muted">{t.seo.categoriesUnknown}</p>
      ) : null}
      {rows.length ? (
        <SeoPagesTable rows={rows} t={t.seo} />
      ) : (
        <ListEmpty text={t.list.noResults}>
          <Button href="/admin/seo" variant="outline" size="sm">
            {t.list.clearFilters}
          </Button>
        </ListEmpty>
      )}
    </>
  );
}
