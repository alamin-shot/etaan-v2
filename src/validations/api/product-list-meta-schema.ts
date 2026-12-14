import { z } from "zod";

import { facetsSchema } from "@/validations/api/catalog/facets-schema";
import { paginationSchema } from "@/validations/api/common-schemas";

// `meta` of GET /catalog/products (pagination) and GET /search (pagination + facets).
export const productListMetaSchema = z.object({
  pagination: paginationSchema,
  facets: facetsSchema.optional(),
});
