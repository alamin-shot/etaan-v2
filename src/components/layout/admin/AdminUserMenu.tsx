"use client";

import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Popover } from "@/components/ui/popover";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { useAdminUserMenu } from "@/hooks/admin/shell/use-admin-user-menu";
import { fill } from "@/lib/text/fill";
import type { AdminTextProps } from "@/types/components/layout/admin";

// Account menu: name and role, Light/Dark (D-156) and "Log out".
export function AdminUserMenu({ t }: AdminTextProps) {
  const { staff, menu, anchorRef, saveTheme, loggingOut, logOut } =
    useAdminUserMenu();
  const role = t.roles[staff.role];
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
        className="flex min-h-11 items-center gap-2 px-2 text-sm hover:bg-bg-subtle"
      >
        <Icon name="user" size={20} />
        <span className="hidden md:inline">{staff.name}</span>
        <Icon name="chevron-down" size={16} />
      </button>
      <Popover
        open={menu.open}
        onClose={menu.onClose}
        anchorRef={anchorRef}
        placement="bottom-end"
        role="dialog"
        label={label}
        className="w-72 p-4"
      >
        <div className="flex flex-col gap-4">
          <p className="text-sm">
            {fill(t.shell.signedInAs, { name: staff.name, role })}
          </p>
          <ThemeToggle
            variant="row"
            labels={{
              row: t.shell.themeDark,
              toDark: t.shell.themeDark,
              toLight: t.shell.themeLight,
            }}
            onChange={saveTheme}
          />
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
