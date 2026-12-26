import "server-only";

import { moduleWrite } from "@/lib/server-functions/routes/module-write";
import {
  customerBlockSchema,
  customerNoteSchema,
  customerSchema,
  customerUpdateSchema,
  customerWriteSchema,
} from "@/validations/api/admin/customer-schemas";
import type { ServerRoute } from "@/types/server-functions/server-call";

const common = {
  module: "customers",
  method: "POST",
  result: customerSchema,
} as const;

// Customers (BACKEND-ADMIN §§5, 20): add and change, notes, and refusing a phone number's orders.
export const STAFF_CUSTOMER_ROUTES: readonly ServerRoute[] = [
  moduleWrite({
    ...common,
    pattern: "/customers",
    permission: "customers.create",
    body: customerWriteSchema,
    keyed: true,
  }),
  moduleWrite({
    ...common,
    method: "PATCH",
    pattern: "/customers/:id",
    permission: "customers.edit",
    body: customerUpdateSchema,
  }),
  moduleWrite({
    ...common,
    pattern: "/customers/:id/notes",
    permission: "customers.edit",
    body: customerNoteSchema,
  }),
  moduleWrite({
    ...common,
    pattern: "/customers/:id/block",
    permission: "customers.block",
    body: customerBlockSchema,
  }),
];
