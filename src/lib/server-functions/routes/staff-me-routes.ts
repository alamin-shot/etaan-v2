import "server-only";

import { z } from "zod";

import { RATE_LIMITS } from "@/constants/security/rate-limits";
import { isCommonPassword } from "@/lib/security/is-common-password";
import { moduleRead } from "@/lib/server-functions/routes/module-read";
import { moduleWrite } from "@/lib/server-functions/routes/module-write";
import {
  accountNameSchema,
  accountPasswordSchema,
} from "@/validations/api/admin/account-schemas";
import {
  notificationsReadSchema,
  notificationsSchema,
} from "@/validations/api/admin/notification-schemas";
import {
  workspaceChangeSchema,
  workspaceSchema,
} from "@/validations/api/admin/workspace-schemas";
import { staffResponseSchema } from "@/validations/api/admin/staff-schemas";
import type { ServerRoute } from "@/types/server-functions/server-call";

// Everyone who can open the admin has it: these calls are about the person themself.
const permission = "overview.view" as const;
const none = z.undefined();

// My account, notifications (BACKEND-ADMIN §18) and my workspace (§23).
export const STAFF_ME_ROUTES: readonly ServerRoute[] = [
  moduleWrite({
    module: "account",
    method: "PATCH",
    pattern: "/me",
    permission,
    body: accountNameSchema,
    result: staffResponseSchema,
  }),
  moduleWrite({
    module: "account",
    method: "POST",
    pattern: "/me/password",
    permission,
    body: accountPasswordSchema,
    result: none,
    rule: RATE_LIMITS.staffPassword,
    refuse: async ({ password }) =>
      (await isCommonPassword(password)) ? "PASSWORD_COMMON" : null,
  }),
  moduleWrite({
    module: "account",
    method: "POST",
    pattern: "/me/sessions/sign-out-others",
    permission,
    result: none,
  }),
  moduleWrite({
    module: "workspace",
    method: "PUT",
    pattern: "/me/workspace",
    permission,
    body: workspaceChangeSchema,
    result: workspaceSchema,
  }),
  moduleRead({
    module: "notifications",
    pattern: "/notifications",
    permission,
    query: z.object({}),
    result: notificationsSchema,
  }),
  moduleWrite({
    module: "notifications",
    method: "POST",
    pattern: "/notifications/read",
    permission,
    body: notificationsReadSchema,
    result: notificationsSchema,
  }),
];
