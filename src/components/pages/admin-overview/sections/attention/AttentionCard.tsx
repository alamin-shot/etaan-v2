import Link from "next/link";

import { AdminIcon } from "@/components/shared/admin/AdminIcon";
import { formatNumber } from "@/lib/text/format-number";
import type { AttentionCardProps } from "@/types/components/pages/admin-overview";

// One thing waiting for staff; the card opens its list.
export function AttentionCard({ item }: AttentionCardProps) {
  return (
    <Link
      href={item.href}
      className="flex min-h-14 items-center gap-3 rounded-card border border-border bg-bg px-4 py-3 text-sm shadow-sm transition-colors duration-(--duration-fast) hover:bg-bg-subtle"
    >
      <AdminIcon name={item.icon} size={20} className="text-accent" />
      <span className="min-w-0 flex-1 font-medium">{item.label}</span>
      <span className="text-lg font-bold tabular-nums">
        {formatNumber(item.count)}
      </span>
      <AdminIcon name="chevron-right" size={16} className="text-fg-muted" />
    </Link>
  );
}
