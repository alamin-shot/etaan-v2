import "server-only";

import { z } from "zod";

import { moduleWrite } from "@/lib/server-functions/routes/module-write";
import { customerSchema } from "@/validations/api/admin/customer-schemas";
import {
  eraseSchema,
  joinPreviewRequestSchema,
  joinPreviewSchema,
  joinSchema,
} from "@/validations/api/admin/privacy-schemas";
import type { ServerRoute } from "@/types/server-functions/server-call";

const common = {
  module: "privacy",
  method: "POST",
  permission: "customers.delete",
} as const;

// Personal data (BACKEND-ADMIN §33); only the Owner has customers.delete.
export const STAFF_PRIVACY_ROUTES: readonly ServerRoute[] = [
  moduleWrite({
    ...common,
    pattern: "/customers/:id/erase",
    body: eraseSchema,
    result: z.undefined(),
    keyed: true,
  }),
  moduleWrite({
    ...common,
    pattern: "/customers/:id/join/preview",
    body: joinPreviewRequestSchema,
    result: joinPreviewSchema,
  }),
  moduleWrite({
    ...common,
    pattern: "/customers/:id/join",
    body: joinSchema,
    result: customerSchema,
    keyed: true,
  }),
];
