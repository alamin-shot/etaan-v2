import { adminRequest } from "@/lib/admin/http/admin-request";
import { arrangeSchema } from "@/validations/api/admin/arrange-schemas";
import type { ArrangeWrite } from "@/types/admin/arrange";

// The order of products inside a category (BACKEND-ADMIN §27).
export const saveArrange = (data: ArrangeWrite) =>
  adminRequest(
    { method: "PUT", url: "/products/arrange", data },
    arrangeSchema,
  );
