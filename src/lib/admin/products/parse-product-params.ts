import { adminProductQuerySchema } from "@/validations/api/admin/product-schemas";
import type { AdminProductQuery } from "@/types/api/admin/products";

type Params = Record<string, string | string[] | undefined>;

const first = (value: string | string[] | undefined) =>
  Array.isArray(value) ? value[0] : value;

// The products list URL → a valid query (§13.2). A bad value (typo, old link) is dropped on its
// own, so the other filters still apply.
export function parseProductParams(params: Params): AdminProductQuery {
  const kept: Record<string, string> = {};
  for (const [name, field] of Object.entries(adminProductQuerySchema.shape)) {
    const value = first(params[name]);
    if (value !== undefined && field.safeParse(value).success)
      kept[name] = value;
  }
  return adminProductQuerySchema.parse(kept);
}
