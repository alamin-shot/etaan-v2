import { AdminBreadcrumb } from "./AdminBreadcrumb";
import { AdminMobileNav } from "./AdminMobileNav";
import { AdminThemeSwitch } from "./AdminThemeSwitch";
import { AdminUserMenu } from "./AdminUserMenu";
import { PaletteButton } from "./PaletteButton";
import type { AdminTopbarProps } from "@/types/components/layout/admin";

// Top bar (plan 20): menu button (small screens), breadcrumb, search (⌘K), theme,
// notifications, account menu.
export function AdminTopbar(props: AdminTopbarProps) {
  const { t, items, menu, tools, bell, ...rest } = props;
  return (
    <header className="sticky top-0 z-(--z-sticky) flex h-14 items-center gap-2 border-b border-border bg-header px-2 backdrop-blur-md sm:px-4 lg:gap-3 lg:px-6">
      <AdminMobileNav {...rest} t={t} items={menu} />
      <div className="min-w-0 flex-1">
        <AdminBreadcrumb t={t} items={items} />
      </div>
      {tools}
      <PaletteButton t={t} />
      <AdminThemeSwitch t={t} iconsOnly className="max-md:hidden" />
      {bell}
      <AdminUserMenu {...rest} t={t} />
    </header>
  );
}
