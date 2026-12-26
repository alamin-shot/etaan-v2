"use client";

import { AdminIcon } from "@/components/shared/admin/AdminIcon";
import { Avatar } from "@/components/ui/avatar";
import { IconButton } from "@/components/ui/icon-button";
import { useStaffLogout } from "@/hooks/admin/session/use-staff-logout";
import { useAdminSessionStore } from "@/hooks/store/use-admin-session-store";
import { selectStaff } from "@/store/admin/session/admin-session-selectors";
import { roleName } from "@/lib/admin/roles/role-name";
import type { AdminSidebarUserProps } from "@/types/components/layout/admin";

// The foot of the sidebar: who is signed in, and "Log out" (every tab).
export function AdminSidebarUser({ t, collapsed }: AdminSidebarUserProps) {
  const staff = useAdminSessionStore(selectStaff);
  const { pending, logOut } = useStaffLogout();
  return (
    <div
      className={
        collapsed
          ? "flex flex-col items-center gap-2 border-t border-border py-3"
          : "flex items-center gap-3 border-t border-border p-3"
      }
    >
      <Avatar name={staff.name} />
      {collapsed ? null : (
        <p className="min-w-0 flex-1 text-sm font-medium">
          <span className="block truncate">{staff.name}</span>
          <span className="block truncate text-xs font-normal text-fg-muted">
            {roleName(staff, t.roles)}
          </span>
        </p>
      )}
      <IconButton
        label={t.shell.logOut}
        disabled={pending}
        onClick={() => void logOut("user")}
        icon={<AdminIcon name="log-out" />}
      />
    </div>
  );
}
