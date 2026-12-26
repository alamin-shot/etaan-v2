import "server-only";

import { staffData } from "@/lib/admin/staff-data";
import { productOptionsSchema } from "@/validations/api/admin/product-bulk-schemas";
import type { AdminSizeGuide } from "@/types/api/admin/content";
import type { FilterOption } from "@/types/components/shared/admin-filters";

// The categories a size guide can be used for; none while the backend sends no `categoryIds`.
export async function guideCategories({
  categoryIds,
}: AdminSizeGuide): Promise<FilterOption[]> {
  if (!categoryIds) return [];
  const options = await staffData(
    { method: "GET", path: "/admin/products/options" },
    productOptionsSchema,
  );
  return options.ok
    ? options.data.editorCategories.map(({ value, label }) => ({
        value,
        label,
      }))
    : [];
}
