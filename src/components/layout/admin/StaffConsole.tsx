import { headers } from "next/headers";

import { AdminShell } from "./AdminShell";
import { ADMIN_PATH_HEADER } from "@/constants/admin/routes";
import { requireStaff } from "@/lib/admin/require-staff";
import { safeAdminReturnTo } from "@/lib/admin/safe-admin-return-to";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { StaffConsoleProps } from "@/types/components/layout/admin";

// Checks the staff member on the server (D-149 layer 2) and opens the shell with their profile.
export async function StaffConsole({ children }: StaffConsoleProps) {
  const returnTo = safeAdminReturnTo((await headers()).get(ADMIN_PATH_HEADER));
  const [staff, t, common] = await Promise.all([
    requireStaff(returnTo),
    getDictionary("admin"),
    getDictionary("common"),
  ]);
  return (
    <AdminShell staff={staff} t={t} closeLabel={common.close}>
      {children}
    </AdminShell>
  );
}
