import { z } from "zod";

import { adminRequest } from "@/lib/admin/http/admin-request";
import { adminCategoryDetailSchema } from "@/validations/api/admin/category-schemas";
import type {
  CategoryCreate,
  CategoryMove,
  CategoryUpdate,
} from "@/types/api/admin/categories";

// Category services (L3, D-268): /admin/api/categories/* only. Paths keep their "/".
export const createCategory = (body: CategoryCreate) =>
  adminRequest(
    { method: "POST", url: "/categories", data: body },
    adminCategoryDetailSchema,
  );

export const updateCategory = (path: string, body: CategoryUpdate) =>
  adminRequest(
    { method: "PATCH", url: `/categories/${path}`, data: body },
    adminCategoryDetailSchema,
  );

export const deleteCategory = (path: string) =>
  adminRequest({ method: "DELETE", url: `/categories/${path}` }, z.undefined());

export const moveCategory = (body: CategoryMove) =>
  adminRequest(
    { method: "POST", url: "/categories/move", data: body },
    z.undefined(),
  );
