import { AdminNavLink } from "./AdminNavLink";
import { FavouriteLinks } from "./workspace/FavouriteLinks";
import { navSections } from "@/lib/admin/nav-sections";
import { cn } from "@/lib/cn";
import type { AdminNavListProps } from "@/types/components/layout/admin";

// The console's page links under their group headings (D-310); a line stands for the heading in
// the collapsed rail.
export function AdminNavList({
  t,
  items,
  badges,
  pathname,
  collapsed,
  favourites,
  foot,
  onNavigate,
}: AdminNavListProps) {
  const sections = navSections(items).map(({ group, items: links }) => (
    <div
      key={group ?? "top"}
      className={cn(
        "pb-4",
        collapsed && group && "border-t border-border pt-4",
      )}
    >
      {group ? (
        <p
          className={cn(
            "px-3 pb-2 text-2xs font-medium tracking-widest text-fg-muted uppercase",
            collapsed && "sr-only",
          )}
        >
          {t.navGroups[group]}
        </p>
      ) : null}
      <ul
        aria-label={group ? t.navGroups[group] : undefined}
        className="flex flex-col gap-1"
      >
        {links.map((item) => (
          <li key={item.id}>
            <AdminNavLink
              item={item}
              label={t.nav[item.id]}
              badge={badges?.[item.id]}
              pathname={pathname}
              collapsed={collapsed}
              onNavigate={onNavigate}
            />
          </li>
        ))}
      </ul>
    </div>
  ));
  return (
    <>
      {favourites ? (
        <FavouriteLinks
          {...favourites}
          collapsed={collapsed}
          onNavigate={onNavigate}
        />
      ) : null}
      {sections}
      {collapsed ? null : foot}
    </>
  );
}
