import { Card } from "@/components/ui/card";
import type { OverviewListProps } from "@/types/components/pages/admin-overview";

// A small titled list (top products, low stock): name on the left, the number on the right.
export function OverviewList({ heading, empty, items }: OverviewListProps) {
  return (
    <Card as="section" padding="md" className="flex flex-col gap-3">
      <h2 className="text-lg font-semibold">{heading}</h2>
      {items.length === 0 ? (
        <p className="text-sm text-fg-muted">{empty}</p>
      ) : (
        <ul className="flex flex-col divide-y divide-border">
          {items.map((item) => (
            <li
              key={item.id}
              className="flex justify-between gap-3 py-2 text-sm"
            >
              <span>{item.name}</span>
              <span className="shrink-0 text-fg-muted tabular-nums">
                {item.detail}
              </span>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}
