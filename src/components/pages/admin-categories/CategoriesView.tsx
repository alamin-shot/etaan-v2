import { CategoriesTable } from "./CategoriesTable";
import { Button } from "@/components/ui/button";
import { requirePermission } from "@/lib/admin/require-permission";
import { staffData } from "@/lib/admin/staff-data";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { adminCategoryListSchema } from "@/validations/api/admin/category-schemas";

// Categories (L3, D-268): the tree as one table, rendered on the server. Row actions (move,
// delete) are a small client leaf. A failed load throws to the console error page.
export async function CategoriesView() {
  const [staff, t] = await Promise.all([
    requirePermission("categories.view", "/admin/categories"),
    getDictionary("admin"),
  ]);
  const list = await staffData(
    { method: "GET", path: "/admin/categories" },
    adminCategoryListSchema,
  );
  if (!list.ok) throw new Error(`Categories failed: ${list.error.code}`);
  const has = (code: string) => staff.permissions.some((p) => p === code);
  const c = t.categories;
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="me-auto text-2xl font-bold">{c.heading}</h1>
        {has("categories.create") ? (
          <Button href="/admin/categories/new" size="sm">
            {c.new}
          </Button>
        ) : null}
      </div>
      <p className="text-sm text-fg-muted">{c.summary}</p>
      <CategoriesTable
        items={list.data.items}
        can={{ edit: has("categories.edit"), delete: has("categories.delete") }}
        t={t}
      />
    </div>
  );
}
