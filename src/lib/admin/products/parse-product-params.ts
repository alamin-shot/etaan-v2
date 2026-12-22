import { parseListParams } from "@/lib/admin/list/parse-list-params";
import { adminProductQuerySchema } from "@/validations/api/admin/product-schemas";
import type { RawSearchParams } from "@/types/params/listing";

// The products list URL → a valid query (§13.2).
export const parseProductParams = (params: RawSearchParams) =>
  parseListParams(adminProductQuerySchema, params);
