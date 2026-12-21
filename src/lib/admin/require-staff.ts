import "server-only";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { cache } from "react";

import { ADMIN_COOKIE } from "@/config/admin/cookies";
import { adminLoginUrl, adminRefreshUrl } from "@/lib/admin/admin-login-url";
import { callDataSource } from "@/lib/data-source/call-data-source";
import { staffMeResponseSchema } from "@/validations/api/admin/staff-schemas";

// One call per request, however many parts of the page check (React cache: never shared between
// requests or people).
const staffMe = cache((accessToken: string) =>
  callDataSource(
    {
      method: "GET",
      path: "/admin/auth/me",
      headers: { authorization: `Bearer ${accessToken}` },
    },
    staffMeResponseSchema,
  ),
);

// Server check for every console page (D-149 layer 2), after proxy.ts: the signed-in staff member
// or a redirect. No `adm_at` → renew first when the stamp exists, else sign in. 401 → the refresh
// route renews or clears the cookies (a page cannot). Other failures throw to the error page.
export async function requireStaff(returnTo: string) {
  await connection(); // staff data is never part of a prefetch
  const jar = await cookies();
  const accessToken = jar.get(ADMIN_COOKIE.access)?.value;
  if (!accessToken) {
    redirect(
      jar.has(ADMIN_COOKIE.expiry)
        ? adminRefreshUrl(returnTo)
        : adminLoginUrl(returnTo),
    );
  }
  const result = await staffMe(accessToken);
  if (result.ok) return result.data.staff;
  if (result.error.status !== 401) {
    throw new Error(`Staff check failed: ${result.error.code}`);
  }
  redirect(adminRefreshUrl(returnTo));
}
