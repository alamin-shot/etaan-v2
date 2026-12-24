import Link from "next/link";

import { AdminIcon } from "@/components/shared/admin/AdminIcon";
import { cn } from "@/lib/cn";
import { isCurrentSection } from "@/lib/admin/is-current-section";
import type { AdminNavLinkProps } from "@/types/components/layout/admin";

const link =
  "flex min-h-11 items-center gap-3 rounded-control border-s-2 border-transparent px-3 text-sm font-medium text-fg-muted " +
  "transition-colors duration-(--duration-fast) hover:bg-bg-subtle hover:text-fg " +
  "aria-[current=page]:border-accent aria-[current=page]:bg-accent-soft aria-[current=page]:text-accent";

// One page link; in the collapsed rail only the icon shows (the name stays for screen readers).
export function AdminNavLink({
  item,
  label,
  badge,
  pathname,
  collapsed,
  onNavigate,
}: AdminNavLinkProps) {
  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      aria-current={isCurrentSection(item, pathname) ? "page" : undefined}
      title={collapsed ? label : undefined}
      className={cn(link, collapsed && "justify-center px-0")}
    >
      <AdminIcon name={item.icon} size={20} />
      <span className={cn(collapsed && "sr-only")}>{label}</span>
      {badge ? (
        <span className={cn("ms-auto", collapsed && "sr-only")}>{badge}</span>
      ) : null}
    </Link>
  );
}
