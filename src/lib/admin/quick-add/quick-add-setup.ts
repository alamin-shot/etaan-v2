import "server-only";

import { isModuleOn } from "@/lib/admin/modules/is-module-on";
import { requireStaff } from "@/lib/admin/require-staff";
import { staffData } from "@/lib/admin/staff-data";
import { uiText } from "@/lib/admin/ui-text";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { adminCategoryListSchema } from "@/validations/api/admin/category-schemas";
import type { QuickAddKind, QuickAddSetup } from "@/types/admin/quick-add";

const ALLOWED = {
  supplier: { code: "purchases.create", module: "purchasing" },
  courier: { code: "couriers.create", module: "delivery" },
  category: { code: "categories.create", module: null },
  colour: { code: "settings.edit", module: "lists" },
  collection: { code: "categories.create", module: "productTools" },
} as const;

async function placesOf(kind: QuickAddKind) {
  if (kind !== "category") return { groups: [], sizeSets: [] };
  const result = await staffData(
    { method: "GET", path: "/admin/categories" },
    adminCategoryListSchema,
  );
  if (!result.ok) return null;
  const { groups, sizeSets } = result.data;
  const sizes = sizeSets.map((value) => ({ value, label: value }));
  return { groups, sizeSets: sizes };
}

// "New supplier" inside a form, for people who may add one; null for the others.
export async function quickAdd(
  kind: QuickAddKind,
): Promise<QuickAddSetup | null> {
  const { code, module } = ALLOWED[kind];
  if (module && !isModuleOn(module)) return null;
  const { permissions } = await requireStaff("/admin");
  if (!permissions.includes(code)) return null;
  const [admin, { add: t }, places] = await Promise.all([
    getDictionary("admin"),
    getDictionary("adminTools"),
    placesOf(kind),
  ]);
  return places && { kind, ...places, t, ui: uiText(admin) };
}
