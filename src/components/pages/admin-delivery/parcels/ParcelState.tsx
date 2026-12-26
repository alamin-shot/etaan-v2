import { Badge } from "@/components/ui/badge";
import type { ParcelRowProps } from "@/types/components/pages/admin-delivery";

// Late, on the way, or not delivered; under it for how long.
export function ParcelState({ row, t }: ParcelRowProps) {
  const { daysText, dayText, today } = t.parcels;
  const days = { 0: today, 1: dayText }[row.days];
  return (
    <div className="flex flex-col items-start gap-1">
      <Badge
        variant={row.state === "on_the_way" ? "pill-neutral" : "pill-warning"}
      >
        {t.state[row.state]}
      </Badge>
      <span className="text-xs text-fg-muted">
        {days ?? daysText.replace("{count}", String(row.days))}
      </span>
    </div>
  );
}
