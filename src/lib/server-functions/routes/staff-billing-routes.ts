import "server-only";

import { RATE_LIMITS } from "@/constants/security/rate-limits";
import { moduleWrite } from "@/lib/server-functions/routes/module-write";
import {
  paymentCreateSchema,
  paymentReverseSchema,
} from "@/validations/api/admin/billing-schemas";
import { adminOrderSchema } from "@/validations/api/admin/order-schemas";
import {
  payoutCreateSchema,
  payoutExplainSchema,
  payoutSchema,
} from "@/validations/api/admin/payout-schemas";
import {
  invoiceSettingsSchema,
  settingsSchema,
} from "@/validations/api/admin/settings-schemas";
import type { ServerRoute } from "@/types/server-functions/server-call";

const common = {
  module: "billing",
  method: "POST",
  permission: "billing.settle",
  rule: RATE_LIMITS.adminOrderWrite,
} as const;

// Payments, payouts and what invoices say (BACKEND-ADMIN §14).
export const STAFF_BILLING_ROUTES: readonly ServerRoute[] = [
  moduleWrite({
    ...common,
    pattern: "/orders/:id/payments",
    permission: "billing.create",
    body: paymentCreateSchema,
    result: adminOrderSchema,
    keyed: true,
  }),
  moduleWrite({
    ...common,
    pattern: "/orders/:id/payments/:paymentId/reverse",
    body: paymentReverseSchema,
    result: adminOrderSchema,
    keyed: true,
  }),
  moduleWrite({
    ...common,
    pattern: "/payouts",
    body: payoutCreateSchema,
    result: payoutSchema,
    keyed: true,
  }),
  moduleWrite({
    ...common,
    pattern: "/payouts/:id/explain",
    body: payoutExplainSchema,
    result: payoutSchema,
  }),
  moduleWrite({
    ...common,
    method: "PATCH",
    pattern: "/settings/invoice",
    permission: "settings.edit",
    body: invoiceSettingsSchema,
    result: settingsSchema,
  }),
];
