import { OverviewListRow } from "./OverviewListRow";
import { Panel } from "@/components/shared/admin";
import type { OverviewListProps } from "@/types/components/pages/admin-overview";

// A list in a panel (top products, low stock): name, number, and a bar under them. Each row opens
// what it counted; rows share the panel's height.
export function OverviewList({
  id,
  heading,
  empty,
  items,
  ranked = false,
}: OverviewListProps) {
  const List = ranked ? "ol" : "ul";
  return (
    <Panel id={id} title={heading}>
      {items.length === 0 ? (
        <p className="p-5 text-sm text-fg-muted">{empty}</p>
      ) : (
        <List className="flex flex-1 flex-col divide-y divide-border">
          {items.map((item, index) => (
            <OverviewListRow
              key={item.id}
              item={item}
              rank={ranked ? index + 1 : undefined}
            />
          ))}
        </List>
      )}
    </Panel>
  );
}
