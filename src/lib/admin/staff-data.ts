import "server-only";

import { cookies } from "next/headers";
import { connection } from "next/server";
import type { z } from "zod";

import { ADMIN_COOKIE } from "@/config/admin/cookies";
import { callDataSource } from "@/lib/data-source/call-data-source";
import type { DataSourceRequest } from "@/types/data-source/request";

// A backend read for a console page, as the signed-in staff member (bearer token, server to
// server). The page checks requireStaff/requirePermission before it shows anything.
export async function staffData<S extends z.ZodType>(
  request: Omit<DataSourceRequest, "headers">,
  schema: S,
) {
  await connection(); // staff data is never part of a prefetch
  const token = (await cookies()).get(ADMIN_COOKIE.access)?.value ?? "";
  return callDataSource(
    { ...request, headers: { authorization: `Bearer ${token}` } },
    schema,
  );
}
