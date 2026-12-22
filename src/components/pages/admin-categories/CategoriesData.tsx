import { CategoriesTable } from "./CategoriesTable";
import { requirePermission } from "@/lib/admin/require-permission";
import { staffData } from "@/lib/admin/staff-data";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { adminCategoryListSchema } from "@/validations/api/admin/category-schemas";

// The category tree, loaded side by side with the permission check (a refusal wins, D-275). A
// failed load throws to the console error page.
export async function CategoriesData() {
  const [staff, t, list] = await Promise.all([
    requirePermission("categories.view", "/admin/categories"),
    getDictionary("admin"),
    staffData(
      { method: "GET", path: "/admin/categories" },
      adminCategoryListSchema,
    ),
  ]);
  if (!list.ok) throw new Error(`Categories failed: ${list.error.code}`);
  return (
    <CategoriesTable
      items={list.data.items}
      can={{
        edit: staff.permissions.includes("categories.edit"),
        delete: staff.permissions.includes("categories.delete"),
      }}
      t={t}
    />
  );
}
