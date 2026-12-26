import { z } from "zod";

import {
  customerQuerySchema,
  customerRowSchema,
} from "@/validations/api/admin/customer-schemas";

// GET /admin/customers/export (BACKEND-ADMIN §18): the filters of the list, no pages. Owner only.
export const customerExportQuerySchema = customerQuerySchema.omit({
  page: true,
});
export const customerExportSchema = z.object({
  items: z.array(customerRowSchema.extend({ email: z.string().nullable() })),
});
