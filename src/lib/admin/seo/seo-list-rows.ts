import { categoryEditorHref } from "@/lib/admin/categories/category-form-values";
import { pageSeoHref, seoPagePath } from "@/lib/admin/seo/page-seo-href";
import type { AdminCategoryRow } from "@/types/api/admin/categories";
import type { AdminPageSeo } from "@/types/api/admin/page-seo";
import type { SeoListQuery, SeoListRow } from "@/types/admin/seo-list";
import type { SeoText } from "@/types/forms/admin-page-seo";

// Home, information pages, size guide and categories in one list (D-310).
export const seoListRows = (
  pages: readonly AdminPageSeo[],
  categories: readonly AdminCategoryRow[],
  names: SeoText["names"],
): SeoListRow[] => [
  ...pages.map((page) => ({
    id: page.id,
    kind: "page" as const,
    name: names[page.id],
    path: seoPagePath(page.id) || "/",
    editHref: pageSeoHref(page.id),
    title: page.title,
  })),
  ...categories.map((category) => ({
    id: category.id,
    kind: "category" as const,
    name: category.name,
    path: `/c/${category.id}`,
    editHref: categoryEditorHref(category.id),
    title: category.seoTitle,
  })),
];

// The rows for the filters in the URL. Rows whose search title is unknown match neither "own text"
// nor "automatic".
export function filterSeoRows(
  rows: readonly SeoListRow[],
  { q, kind, text }: SeoListQuery,
) {
  const words = q.toLowerCase();
  return rows.filter(
    (row) =>
      (!kind || row.kind === kind) &&
      (!text ||
        (row.title !== undefined && (text === "own") === Boolean(row.title))) &&
      [row.name, row.path, row.title ?? ""].some((value) =>
        value.toLowerCase().includes(words),
      ),
  );
}
