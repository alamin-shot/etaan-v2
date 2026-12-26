import Link from "next/link";

import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/cn";
import { favouriteHref } from "@/lib/admin/workspace/favourite-href";
import type { FavouriteLinksProps } from "@/types/components/layout/admin-workspace";

// The account's own links, above the menu.
export function FavouriteLinks({
  favourites,
  collapsed,
  onNavigate,
  t,
}: FavouriteLinksProps) {
  if (!favourites.length) return null;
  return (
    <div className="pb-4">
      <p
        className={cn(
          "px-3 pb-2 text-2xs font-medium tracking-widest text-fg-muted uppercase",
          collapsed && "sr-only",
        )}
      >
        {t.heading}
      </p>
      <ul aria-label={t.heading} className="flex flex-col gap-1">
        {favourites.map(({ label, href }) => (
          <li key={href}>
            <Link
              href={favouriteHref(href)}
              prefetch={false}
              onClick={onNavigate}
              title={collapsed ? label : undefined}
              className={cn(
                "flex min-h-11 items-center gap-3 rounded-control px-3 text-sm font-medium text-fg-muted transition-colors duration-(--duration-fast) hover:bg-bg-subtle hover:text-fg",
                collapsed && "justify-center px-0",
              )}
            >
              <Icon name="star" size={20} />
              <span className={cn("truncate", collapsed && "sr-only")}>
                {label}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
