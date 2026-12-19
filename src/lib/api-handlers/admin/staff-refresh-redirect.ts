import "server-only";

import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import { adminLoginUrl } from "@/lib/admin/admin-login-url";
import { clearAdminCookies, setAdminCookies } from "@/lib/admin/admin-cookies";
import { rotateStaffTokens } from "@/lib/api-handlers/admin/staff-refresh";
import { requestIdOf } from "@/lib/api-proxy/request-id";
import { safeAdminReturnTo } from "@/lib/admin/safe-admin-return-to";

const go = (request: NextRequest, path: string) =>
  NextResponse.redirect(new URL(path, request.url), 303);

// GET /admin/api/auth/refresh?returnTo= (D-234 pattern): proxy.ts sends a page here when
// `adm_at` is gone but the `adm_sx` stamp exists. New tokens → back to returnTo; session over →
// cookies cleared, /admin/login?reason=expired; a passing failure → /admin/login, nothing cleared. Safe as a
// GET: `adm_rt` is SameSite=Strict, so another site cannot start a rotation.
export async function staffRefreshRedirect(request: NextRequest) {
  const requestId = requestIdOf(request.headers);
  const returnTo = safeAdminReturnTo(
    request.nextUrl.searchParams.get("returnTo"),
  );
  const result = await rotateStaffTokens(request, requestId);
  if (!result) return go(request, adminLoginUrl(returnTo));
  if (result.ok)
    return setAdminCookies(go(request, returnTo), result.data.tokens);
  const ended = result.error.status === 401 || result.error.status === 403;
  return ended
    ? clearAdminCookies(go(request, adminLoginUrl(returnTo, "expired")))
    : go(request, adminLoginUrl(returnTo));
}
