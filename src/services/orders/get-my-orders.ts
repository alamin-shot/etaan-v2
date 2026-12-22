import "server-only";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";

import { AUTH_COOKIE } from "@/constants/auth/cookie-names";
import { refreshUrl } from "@/lib/auth/refresh-url";
import { requireUser } from "@/lib/auth/require-user";
import { callDataSourceWithMeta } from "@/lib/data-source/call-data-source-with-meta";
import { paginationSchema } from "@/validations/api/common-schemas";
import { orderSummarySchema } from "@/validations/api/orders/order-schemas";

const metaSchema = z.object({ pagination: paginationSchema });

// Server: one page of the signed-in customer's orders. requireUser sends everyone else to sign in.
export async function getMyOrders(page: number, returnTo: string) {
  await requireUser(returnTo);
  const token = (await cookies()).get(AUTH_COOKIE.access)?.value ?? "";
  const result = await callDataSourceWithMeta(
    {
      method: "GET",
      path: "/orders",
      query: { page: String(page) },
      headers: { authorization: `Bearer ${token}` },
    },
    z.array(orderSummarySchema),
    metaSchema,
  );
  if (result.ok) {
    return { orders: result.data, pagination: result.meta.pagination };
  }
  if (result.error.status === 401) redirect(refreshUrl(returnTo));
  throw new Error(`Reading the orders failed: ${result.error.code}`);
}
