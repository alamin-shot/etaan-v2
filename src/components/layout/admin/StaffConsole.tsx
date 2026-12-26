import { headers } from "next/headers";

import { AdminShell } from "./AdminShell";
import { NotificationBell } from "./notifications/NotificationBell";
import { Toaster } from "@/components/shared/toast";
import { ADMIN_PATH_HEADER } from "@/constants/admin/routes";
import { isModuleOn } from "@/lib/admin/modules/is-module-on";
import { requireStaff } from "@/lib/admin/require-staff";
import { safeAdminReturnTo } from "@/lib/admin/safe-admin-return-to";
import { readWorkspace } from "@/lib/admin/workspace/read-workspace";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { StaffConsoleProps } from "@/types/components/layout/admin";

// Checks the staff member on the server (D-149 layer 2) and opens the shell with their profile.
export async function StaffConsole({ children }: StaffConsoleProps) {
  const returnTo = safeAdminReturnTo((await headers()).get(ADMIN_PATH_HEADER));
  const [staff, t, common, office, tools, workspace] = await Promise.all([
    requireStaff(returnTo),
    getDictionary("admin"),
    getDictionary("common"),
    getDictionary("adminOffice"),
    getDictionary("adminTools"),
    readWorkspace(),
  ]);
  return (
    <>
      <AdminShell
        staff={staff}
        t={t}
        tools={tools}
        workspace={workspace}
        closeLabel={common.close}
        bell={
          isModuleOn("notifications") ? (
            <NotificationBell t={office.notifications} today={t.today} />
          ) : null
        }
      >
        {children}
      </AdminShell>
      <Toaster closeLabel={common.close} />
    </>
  );
}
