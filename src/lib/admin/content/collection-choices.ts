import "server-only";

import { isModuleOn } from "@/lib/admin/modules/is-module-on";
import { staffData } from "@/lib/admin/staff-data";
import { collectionOptionsSchema } from "@/validations/api/admin/collection-schemas";
import type { FilterOption } from "@/types/components/shared/admin-filters";

// The collections a product row can show (plan 25 M); none while they are switched off.
export async function collectionChoices(): Promise<FilterOption[]> {
  if (!isModuleOn("productTools")) return [];
  const result = await staffData(
    { method: "GET", path: "/admin/collections/options" },
    collectionOptionsSchema,
  );
  if (!result.ok) return [];
  return result.data.items.map(({ id, name }) => ({ value: id, label: name }));
}
