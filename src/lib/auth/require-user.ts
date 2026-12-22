import "server-only";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { connection } from "next/server";

import { AUTH_COOKIE } from "@/constants/auth/cookie-names";
import { loginUrl } from "@/lib/auth/login-url";
import { refreshUrl } from "@/lib/auth/refresh-url";
import { callDataSource } from "@/lib/data-source/call-data-source";
import { meResponseSchema } from "@/validations/api/auth/user-schema";

// Server check for a protected page (plan 14 §4, D-087), after proxy.ts: the signed-in user, or a
// redirect. No `at` → renew first when the `sx` stamp exists, else login. The backend refuses the
// token (401) → the refresh route renews it or clears the cookies (a page cannot), so /login never
// loops back here. 403 → /forbidden. Other failures throw to the route's error page.
export async function requireUser(returnTo: string) {
  await connection(); // personal data is never part of a prefetch
  const jar = await cookies();
  const accessToken = jar.get(AUTH_COOKIE.access)?.value;
  if (!accessToken) {
    redirect(
      jar.has(AUTH_COOKIE.expiry)
        ? refreshUrl(returnTo)
        : loginUrl(returnTo, ""),
    );
  }
  const result = await callDataSource(
    {
      method: "GET",
      path: "/auth/me",
      headers: { authorization: `Bearer ${accessToken}` },
    },
    meResponseSchema,
  );
  if (result.ok && result.data.user) return result.data.user;
  if (!result.ok && result.error.status === 403) redirect("/forbidden");
  if (!result.ok && result.error.status !== 401) {
    throw new Error(`Account check failed: ${result.error.code}`);
  }
  redirect(refreshUrl(returnTo));
}
