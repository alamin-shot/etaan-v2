import "server-only";

import { staffData } from "@/lib/admin/staff-data";
import { supplierOptionsSchema } from "@/validations/api/admin/supplier-schemas";
import type { FilterOption } from "@/types/components/shared/admin-filters";

// The suppliers in use, for a choice; none when they can't be read.
export async function supplierOptions(): Promise<FilterOption[]> {
  const result = await staffData(
    { method: "GET", path: "/admin/suppliers/options" },
    supplierOptionsSchema,
  );
  if (!result.ok) return [];
  return result.data.items.map(({ id, name }) => ({ value: id, label: name }));
}
