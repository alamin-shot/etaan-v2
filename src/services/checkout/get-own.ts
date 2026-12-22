import "server-only";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import type { z } from "zod";

import { AUTH_COOKIE } from "@/constants/auth/cookie-names";
import { CART_COOKIE, CART_SESSION_HEADER } from "@/constants/cart/cart";
import { refreshUrl } from "@/lib/auth/refresh-url";
import { parseCartSession } from "@/lib/cart/cart-cookies";
import { callDataSource } from "@/lib/data-source/call-data-source";
import type { DataSourceRequest } from "@/types/data-source/request";

// Server: a checkout or order of this visitor, read with the device's bag cookie and, when signed
// in, the customer's token. Never cached. Null = not theirs or unknown (the backend answers the
// same for both). A session that needs renewing goes through the refresh route first (§12.9).
export async function getOwn<S extends z.ZodType>(
  path: DataSourceRequest["path"],
  schema: S,
  returnTo: string,
): Promise<z.output<S> | null> {
  await connection(); // a customer's own data is never part of a prefetch
  const jar = await cookies();
  const token = jar.get(AUTH_COOKIE.access)?.value;
  if (!token && jar.has(AUTH_COOKIE.expiry)) redirect(refreshUrl(returnTo));
  const session = parseCartSession(jar.get(CART_COOKIE.session)?.value);
  if (!token && !session) return null;
  const result = await callDataSource(
    {
      method: "GET",
      path,
      headers: {
        ...(session && { [CART_SESSION_HEADER]: session }),
        ...(token && { authorization: `Bearer ${token}` }),
      },
    },
    schema,
  );
  if (result.ok) return result.data;
  if (result.error.status === 404) return null;
  if (result.error.status === 401) redirect(refreshUrl(returnTo));
  throw new Error(`Reading ${path.split("/")[1]} failed: ${result.error.code}`);
}
