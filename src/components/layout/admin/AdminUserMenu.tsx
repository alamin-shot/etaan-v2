"use client";

import { AdminThemeSwitch } from "./AdminThemeSwitch";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Popover } from "@/components/ui/popover";
import { useAdminUserMenu } from "@/hooks/admin/shell/use-admin-user-menu";
import { roleName } from "@/lib/admin/roles/role-name";
import { fill } from "@/lib/text/fill";
import type { AdminUserMenuProps } from "@/types/components/layout/admin";

// Account menu: name, role and email, the theme (phones; larger screens have it in the top bar)
// and "Log out".
export function AdminUserMenu(props: AdminUserMenuProps) {
  const { t, account, shortcutsLabel } = props;
  const { staff, menu, anchorRef, loggingOut, logOut, showShortcuts } =
    useAdminUserMenu();
  const role = roleName(staff, t.roles);
  const label = fill(t.shell.userMenu, { name: staff.name });
  return (
    <>
      <button
        ref={anchorRef}
        type="button"
        aria-label={label}
        aria-expanded={menu.open}
        aria-haspopup="dialog"
        onClick={menu.onToggle}
        className="flex size-11 shrink-0 items-center justify-center rounded-full"
      >
        <Avatar name={staff.name} className="size-9" />
      </button>
      <Popover
        open={menu.open}
        onClose={menu.onClose}
        anchorRef={anchorRef}
        placement="bottom-end"
        role="dialog"
        label={label}
        className="w-72 p-4 shadow-lg"
      >
        <div className="flex flex-col gap-4">
          <div className="text-sm">
            <p className="font-medium">
              {fill(t.shell.signedInAs, { name: staff.name, role })}
            </p>
            <p className="truncate text-xs text-fg-muted">{staff.email}</p>
          </div>
          <AdminThemeSwitch t={t} className="md:hidden" />
          {account ? (
            <Button
              href="/admin/account"
              prefetch={false}
              variant="outline"
              fullWidth
              onClick={menu.onClose}
            >
              {t.shell.account}
            </Button>
          ) : null}
          <Button variant="ghost" fullWidth onClick={showShortcuts}>
            {shortcutsLabel}
          </Button>
          <Button
            variant="outline"
            fullWidth
            onClick={logOut}
            loading={loggingOut}
            loadingLabel={t.shell.logOut}
          >
            {t.shell.logOut}
          </Button>
        </div>
      </Popover>
    </>
  );
}
