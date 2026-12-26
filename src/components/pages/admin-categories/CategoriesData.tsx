import { CategoriesTable } from "./CategoriesTable";
import { ListEmpty } from "@/components/shared/admin/list";
import { TabLinks } from "@/components/ui/tabs";
import {
  categoryGroups,
  currentCategoryTab,
} from "@/lib/admin/categories/category-tabs";
import { isModuleOn } from "@/lib/admin/modules/is-module-on";
import { requirePermission } from "@/lib/admin/require-permission";
import { staffData } from "@/lib/admin/staff-data";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { adminCategoryListSchema } from "@/validations/api/admin/category-schemas";
import type { CategoriesViewProps } from "@/types/components/pages/admin-categories";

// The category tree, one tab (URL) per audience, loaded side by side with the permission check (a
// refusal wins, D-275). A failed load throws to the console error page.
export async function CategoriesData({ searchParams }: CategoriesViewProps) {
  const [staff, t, list] = await Promise.all([
    requirePermission("categories.view", "/admin/categories"),
    getDictionary("admin"),
    staffData(
      { method: "GET", path: "/admin/categories" },
      adminCategoryListSchema,
    ),
  ]);
  if (!list.ok) throw new Error(`Categories failed: ${list.error.code}`);
  const { items } = list.data;
  const { roots, current } = currentCategoryTab(items, await searchParams);
  if (!current) return <ListEmpty text={t.categories.empty} />;
  return (
    <>
      <TabLinks
        label={t.categories.tabs}
        value={current.id}
        items={roots.map((root) => ({
          id: root.id,
          label: root.name,
          href: `/admin/categories?tab=${encodeURIComponent(root.id)}` as const,
        }))}
      />
      <CategoriesTable
        key={current.id}
        caption={current.name}
        groups={categoryGroups(items, current.id)}
        can={{
          edit: staff.permissions.includes("categories.edit"),
          delete: staff.permissions.includes("categories.delete"),
          arrange:
            isModuleOn("arrange") &&
            staff.permissions.includes("categories.edit"),
        }}
        t={t}
      />
    </>
  );
}
