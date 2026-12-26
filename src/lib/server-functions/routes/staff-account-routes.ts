import "server-only";

import { z } from "zod";

import { staffAcceptInvite } from "@/lib/api-handlers/admin/staff-accept-invite";
import { moduleWrite } from "@/lib/server-functions/routes/module-write";
import {
  staffInviteSchema,
  staffRowSchema,
  staffUpdateSchema,
} from "@/validations/api/admin/staff-account-schemas";
import type { ServerRoute } from "@/types/server-functions/server-call";

const permission = "staff.edit" as const;

// Staff accounts (BACKEND-ADMIN §4), Owner only; and the invited person's first password.
export const STAFF_ACCOUNT_ROUTES: readonly ServerRoute[] = [
  moduleWrite({
    module: "staff",
    method: "POST",
    pattern: "/staff",
    permission: "staff.create",
    body: staffInviteSchema,
    result: staffRowSchema,
    keyed: true,
  }),
  moduleWrite({
    module: "staff",
    method: "PATCH",
    pattern: "/staff/:id",
    permission,
    body: staffUpdateSchema,
    result: staffRowSchema,
  }),
  moduleWrite({
    module: "listTools",
    method: "DELETE",
    pattern: "/staff/:id",
    permission,
    result: z.undefined(),
  }),
  moduleWrite({
    module: "staff",
    method: "POST",
    pattern: "/staff/:id/invite",
    permission,
    result: z.undefined(),
  }),
  moduleWrite({
    module: "staff",
    method: "POST",
    pattern: "/staff/:id/reset-two-step",
    permission,
    result: z.undefined(),
  }),
  {
    method: "POST",
    pattern: "/auth/accept-invite",
    handler: staffAcceptInvite,
  },
];
