import "server-only";

import type { NextRequest } from "next/server";

import { staffHeaders } from "@/lib/admin/staff-headers";
import { callDataSource } from "@/lib/data-source/call-data-source";
import { backendStaffSessionSchema } from "@/validations/api/admin/auth-schemas";

// The second sign-in call: challenge (and code) → { staff, tokens }. No code only while the
// backend itself has two-step sign-in switched off (D-308).
export function finishStaffSignIn(
  request: NextRequest,
  requestId: string,
  challengeId: string,
  code?: string,
) {
  return callDataSource(
    {
      method: "POST",
      path: "/admin/auth/verify-2fa",
      body: { challengeId, ...(code && { code }) },
      headers: staffHeaders(request, requestId),
    },
    backendStaffSessionSchema,
  );
}
