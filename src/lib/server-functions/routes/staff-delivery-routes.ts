import "server-only";

import { RATE_LIMITS } from "@/constants/security/rate-limits";
import { moduleWrite } from "@/lib/server-functions/routes/module-write";
import {
  courierSchema,
  courierUpdateSchema,
  courierWriteSchema,
} from "@/validations/api/admin/courier-schemas";
import {
  unfinishedResultSchema,
  unfinishedSchema,
} from "@/validations/api/admin/unfinished-schemas";
import type { ServerRoute } from "@/types/server-functions/server-call";

// Couriers and unfinished checkouts (BACKEND-ADMIN §15).
export const STAFF_DELIVERY_ROUTES: readonly ServerRoute[] = [
  moduleWrite({
    module: "delivery",
    method: "POST",
    pattern: "/couriers",
    permission: "couriers.create",
    body: courierWriteSchema,
    result: courierSchema,
    keyed: true,
  }),
  moduleWrite({
    module: "delivery",
    method: "PATCH",
    pattern: "/couriers/:id",
    permission: "couriers.edit",
    body: courierUpdateSchema,
    result: courierSchema,
  }),
  moduleWrite({
    module: "delivery",
    method: "POST",
    pattern: "/unfinished-checkouts/:id/result",
    permission: "orders.notes",
    body: unfinishedResultSchema,
    result: unfinishedSchema,
    rule: RATE_LIMITS.adminOrderWrite,
  }),
];
