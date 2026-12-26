import { ActivityEntry } from "./ActivityEntry";
import { Card } from "@/components/ui/card";
import type { ActivityListProps } from "@/types/components/pages/admin-activity";

// Newest first.
export function ActivityList({ entries, ...text }: ActivityListProps) {
  return (
    <Card variant="outlined" padding="none" className="shadow-sm">
      <ol className="flex flex-col divide-y divide-border">
        {entries.map((entry) => (
          <ActivityEntry key={entry.id} entry={entry} {...text} />
        ))}
      </ol>
    </Card>
  );
}
