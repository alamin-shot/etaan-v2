import "server-only";

import { connection } from "next/server";

import { isDemoEnabled } from "@/lib/demo/is-demo-enabled";
import { callDataSource } from "@/lib/data-source/call-data-source";
import { demoStaffAccountsSchema } from "@/validations/api/admin/auth-schemas";

// The demo-accounts panel (D-250 Q8): only on mocks outside production, otherwise null.
export async function loadDemoStaff() {
  const enabled = isDemoEnabled({
    MOCK_BACKEND: process.env.MOCK_BACKEND,
    VERCEL_ENV: process.env.VERCEL_ENV,
  });
  if (!enabled) return null;
  await connection(); // a live mock call, never part of a prefetch
  const result = await callDataSource(
    { method: "GET", path: "/demo/admin-accounts" },
    demoStaffAccountsSchema,
  );
  return result.ok ? result.data : null;
}
