import "server-only";

import { callDataSource } from "@/lib/data-source/call-data-source";
import { categoryTreeSchema } from "@/validations/api/catalog/category-schemas";

// GET /catalog/categories: the visible categories as a tree.
export const getCategoryTree = () =>
  callDataSource(
    { method: "GET", path: "/catalog/categories" },
    categoryTreeSchema,
  );
