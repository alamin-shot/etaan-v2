import { AdminIcon } from "./AdminIcon";
import { Card } from "@/components/ui/card";
import type { StatTileProps } from "@/types/components/shared/admin";

// The card behind every figure (plan 20): caption, large number, and an icon tile in the figure's
// own colour with a steady glow (styles/admin-stat-card.css). `children` = lines under the number.
export function StatTile({
  label,
  value,
  icon,
  tone,
  children,
}: StatTileProps) {
  return (
    <Card
      variant="outlined"
      padding="none"
      className={`stat-card stat-card-${tone} flex h-full flex-col gap-1 p-5`}
    >
      <div className="flex items-start justify-between gap-2">
        <h2 className="text-xs font-medium tracking-wide text-fg-muted uppercase">
          {label}
        </h2>
        <span className="stat-card-icon flex size-10 shrink-0 items-center justify-center rounded-control">
          <AdminIcon name={icon} size={20} />
        </span>
      </div>
      <p className="text-2xl font-bold tabular-nums">{value}</p>
      {children}
    </Card>
  );
}
