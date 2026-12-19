import { notFound } from "next/navigation";

import { CategoryForm } from "./CategoryForm";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import {
  categoryEditorHref,
  emptyCategoryForm,
  toCategoryForm,
} from "@/lib/admin/categories/category-form-values";
import { requirePermission } from "@/lib/admin/require-permission";
import { staffData } from "@/lib/admin/staff-data";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import {
  adminCategoryDetailSchema,
  adminCategoryListSchema,
} from "@/validations/api/admin/category-schemas";
import type { CategoryEditorViewProps } from "@/types/components/pages/admin-category-editor";

// New (`/admin/categories/new`) or edit (`/admin/categories/{path}`) a category (L3, D-268). Loads on the
// server in parallel; the form is one client leaf.
export async function CategoryEditorView({ params }: CategoryEditorViewProps) {
  const path = params ? (await params).path.join("/") : null;
  const [staff, t] = await Promise.all([
    requirePermission(
      path ? "categories.view" : "categories.create",
      path ? categoryEditorHref(path) : "/admin/categories/new",
    ),
    getDictionary("admin"),
  ]);
  const [list, category] = await Promise.all([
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
    <div className="flex max-w-2xl flex-col gap-5">
      <Button
        href="/admin/categories"
        variant="link"
        size="sm"
        iconLeft={<Icon name="chevron-left" />}
        className="self-start"
      >
        {e.back}
      </Button>
      <h1 className="text-2xl font-bold">
        {saved ? saved.name : e.newHeading}
      </h1>
      <CategoryForm
        key={saved?.id ?? "new"}
        category={saved}
        initial={saved ? toCategoryForm(saved) : emptyCategoryForm()}
        groups={list?.data.groups ?? []}
        sizeSets={list?.data.sizeSets ?? []}
        canSave={staff.permissions.some(
          (p) => p === (saved ? "categories.edit" : "categories.create"),
        )}
        t={t}
      />
    </div>
  );
}
