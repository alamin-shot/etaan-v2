import "server-only";

import { callDataSource } from "@/lib/data-source/call-data-source";
import { productIndexSchema } from "@/validations/api/catalog/product-index-schema";

// GET /catalog/product-index: every published product's address and its former ones (D-219).
export const getProductIndex = () =>
  callDataSource(
    { method: "GET", path: "/catalog/product-index" },
    productIndexSchema,
  );
