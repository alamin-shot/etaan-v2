import { createAdminCategory } from "@/mocks/admin/categories/create";
import { listAdminCategories } from "@/mocks/admin/categories/list";
import { moveAdminCategory } from "@/mocks/admin/categories/move";
import { getAdminCategory } from "@/mocks/admin/categories/read";
import { deleteAdminCategory } from "@/mocks/admin/categories/remove";
import { updateAdminCategory } from "@/mocks/admin/categories/update";
import type { MockRoute } from "@/types/mocks/handler";

// Categories minimum (L3, D-268). Paths contain "/", so they come last as a wildcard.
export const CATEGORY_ROUTES: MockRoute[] = [
  { method: "GET", pattern: "/admin/categories", handler: listAdminCategories },
  {
    method: "POST",
    pattern: "/admin/categories",
    handler: createAdminCategory,
  },
  {
    method: "POST",
    pattern: "/admin/categories/move",
    handler: moveAdminCategory,
  },
  {
    method: "GET",
    pattern: "/admin/categories/*path",
    handler: getAdminCategory,
  },
  {
    method: "PATCH",
    pattern: "/admin/categories/*path",
    handler: updateAdminCategory,
  },
  {
    method: "DELETE",
    pattern: "/admin/categories/*path",
    handler: deleteAdminCategory,
  },
];
