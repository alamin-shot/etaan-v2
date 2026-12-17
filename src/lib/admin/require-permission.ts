import "server-only";

import { redirect } from "next/navigation";

import { requireStaff } from "@/lib/admin/require-staff";
import type { PermissionCode } from "@/types/admin/staff";

// Every console page (D-149 layer 3): the staff member, or the 403 page. "/admin/403" keeps typed
// routes happy; on the admin host proxy.ts turns it into /403 with a real 403 status.
export async function requirePermission(
  code: PermissionCode,
  returnTo: string,
) {
  const staff = await requireStaff(returnTo);
  if (!staff.permissions.includes(code)) redirect("/admin/403");
  return staff;
}
