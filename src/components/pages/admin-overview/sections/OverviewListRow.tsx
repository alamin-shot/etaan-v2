import Link from "next/link";

import { MeterBar } from "@/components/shared/admin";
import type { OverviewListRowProps } from "@/types/components/pages/admin-overview";

// One row: a rank (best-seller lists), the name, its number and the bar.
export function OverviewListRow({ item, rank }: OverviewListRowProps) {
  return (
    <li className="relative flex max-h-24 flex-1 items-center gap-3 px-5 py-3 transition-colors duration-(--duration-fast) hover:bg-bg-subtle">
      {rank === undefined ? null : (
        <span
          aria-hidden="true"
          className="flex size-6 shrink-0 items-center justify-center rounded-full bg-accent-soft text-xs font-semibold text-accent tabular-nums"
        >
          {rank}
        </span>
      )}
      <div className="flex min-w-0 flex-1 flex-col gap-2 text-sm">
        <div className="flex justify-between gap-3">
          {/* The link covers the whole row. */}
          <Link
            href={item.href}
            prefetch={false}
            className="min-w-0 truncate font-medium after:absolute after:inset-0"
          >
            {item.name}
          </Link>
          <span className="shrink-0 text-fg-muted tabular-nums">
            {item.detail}
          </span>
        </div>
        <MeterBar percent={item.percent} tone={item.tone} />
      </div>
    </li>
  );
}
