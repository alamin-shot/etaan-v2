import type { z } from "zod";

import type { paginationSchema } from "@/validations/api/common-schemas";
import type { productListMetaSchema } from "@/validations/api/product-list-meta-schema";

export type Pagination = z.infer<typeof paginationSchema>;
export type ProductListMeta = z.infer<typeof productListMetaSchema>;
