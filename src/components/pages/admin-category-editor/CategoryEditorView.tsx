import { notFound } from "next/navigation";

import { CategoryForm } from "./CategoryForm";
import { EditorTitle } from "@/components/shared/admin/EditorTitle";
import { publicEnv } from "@/config/env-public";
import { siteConfig } from "@/config/site/site";
import { MenuBadge } from "@/components/shared/admin/list/MenuBadge";
import {
  categoryEditorHref,
  emptyCategoryForm,
  toCategoryForm,
} from "@/lib/admin/categories/category-form-values";
import { isModuleOn } from "@/lib/admin/modules/is-module-on";
import { requirePermission } from "@/lib/admin/require-permission";
import { staffData } from "@/lib/admin/staff-data";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { displayUrl } from "@/lib/seo/display-url";
import {
  adminCategoryDetailSchema,
  adminCategoryListSchema,
} from "@/validations/api/admin/category-schemas";
import type { CategoryEditorViewProps } from "@/types/components/pages/admin-category-editor";

// New (`/admin/categories/new`) or edit (`/admin/categories/{path}`) a category (L3, D-268). The
// permission check and the data load side by side (a refusal wins); the form is one client leaf.
export async function CategoryEditorView({ params }: CategoryEditorViewProps) {
  const path = params ? (await params).path.join("/") : null;
  const [staff, t, list, category] = await Promise.all([
    requirePermission(
      path ? "categories.view" : "categories.create",
      path ? categoryEditorHref(path) : "/admin/categories/new",
    ),
    getDictionary("admin"),
    path
      ? null
      : staffData(
          { method: "GET", path: "/admin/categories" },
          adminCategoryListSchema,
        ),
    path
      ? staffData(
          { method: "GET", path: `/admin/categories/${path}` },
          adminCategoryDetailSchema,
        )
      : null,
  ]);
  if (category && !category.ok && category.error.status === 404) notFound();
  if (category && !category.ok)
    throw new Error(`Category failed: ${category.error.code}`);
  if (list && !list.ok)
    throw new Error(`Categories failed: ${list.error.code}`);
  const saved = category?.data ?? null;
  const e = t.categoryEditor;
  return (
    <div className="flex max-w-3xl flex-col gap-5">
      <EditorTitle
        backHref="/admin/categories"
        backLabel={e.back}
        title={saved ? saved.name : e.newHeading}
      >
        {saved?.scope === "full" ? (
          <MenuBadge hidden={saved.hidden} t={t.categories} />
        ) : null}
      </EditorTitle>
      <CategoryForm
        key={saved?.id ?? "new"}
        category={saved}
        initial={saved ? toCategoryForm(saved) : emptyCategoryForm()}
        groups={list?.data.groups ?? []}
        sizeSets={list?.data.sizeSets ?? []}
        seo={{
          siteName: siteConfig.name,
          url: displayUrl(publicEnv.NEXT_PUBLIC_SITE_URL, `/c/${path ?? "…"}`),
        }}
        withImage={isModuleOn("productDetails")}
        canSave={staff.permissions.some(
          (p) => p === (saved ? "categories.edit" : "categories.create"),
        )}
        t={t}
      />
    </div>
  );
}
