import { AdminSessionWatcher } from "./AdminSessionWatcher";
import { AdminSidebar } from "./AdminSidebar";
import { AdminTopbar } from "./AdminTopbar";
import { OrdersToConfirm } from "./OrdersToConfirm";
import { ArrangeMenu } from "./workspace/ArrangeMenu";
import { Shortcuts } from "./workspace/Shortcuts";
import { TopbarTools } from "./workspace/TopbarTools";
import { SkipLink } from "@/components/layout/skip-link";
import { CommandPalette } from "@/components/shared/admin/CommandPalette";
import { IdleWarning } from "@/components/shared/admin/IdleWarning";
import { ADMIN_NAV } from "@/config/admin/nav";
import { allowedItems } from "@/lib/admin/allowed-items";
import { isModuleOn } from "@/lib/admin/modules/is-module-on";
import { uiText } from "@/lib/admin/ui-text";
import { AdminSessionProvider } from "@/store/provider/AdminSessionProvider";
import type { AdminShellProps } from "@/types/components/layout/admin";

// The console frame (plan 20, D-272): sidebar, top bar, content; the palette, shortcuts, idle warning
// and tab watcher are small client leaves. Links show only to roles that may open them (D-149); the
// account can hide some and add its own (plan 26).
export function AdminShell(props: AdminShellProps) {
  const { staff, t, tools, workspace, closeLabel, bell, children } = props;
  const items = allowedItems(ADMIN_NAV, staff.permissions);
  const nav = {
    t,
    badges: staff.permissions.includes("orders.view")
      ? { orders: <OrdersToConfirm t={t} /> }
      : undefined,
    favourites: workspace
      ? { favourites: workspace.favourites, t: tools.favourites }
      : undefined,
    foot: workspace ? (
      <ArrangeMenu
        key={JSON.stringify(workspace)}
        items={items.map(({ id }) => ({ id, label: t.nav[id] }))}
        workspace={workspace}
        t={tools}
        ui={uiText(t)}
      />
    ) : null,
  };
  const menu = items.filter(({ id }) => !workspace?.hidden.includes(id));
  return (
    <AdminSessionProvider init={staff}>
      <SkipLink />
      <div className="flex min-h-dvh">
        <AdminSidebar {...nav} items={menu} />
        <div className="flex min-w-0 flex-1 flex-col">
          <AdminTopbar
            {...nav}
            items={items}
            menu={menu}
            tools={<TopbarTools {...props} />}
            bell={bell}
            account={isModuleOn("account")}
            shortcutsLabel={tools.shortcuts.open}
          />
          <main
            id="main"
            tabIndex={-1}
            className="flex-1 p-4 focus:outline-none lg:p-6"
          >
            {children}
          </main>
        </div>
      </div>
      <CommandPalette t={t} items={items} closeLabel={closeLabel} />
      <Shortcuts t={tools.shortcuts} closeLabel={closeLabel} />
      <IdleWarning t={t.idle} closeLabel={closeLabel} />
      <AdminSessionWatcher />
    </AdminSessionProvider>
  );
}
