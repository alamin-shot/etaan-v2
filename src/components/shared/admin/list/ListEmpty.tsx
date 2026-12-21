import { Card } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import type { ListEmptyProps } from "@/types/components/shared/admin-list";

// A list without rows: what happened and the way back to the full list.
export function ListEmpty({ text, children }: ListEmptyProps) {
  return (
    <Card
      variant="outlined"
      padding="none"
      className="flex flex-col items-center gap-4 px-5 py-14 text-center shadow-sm"
    >
      <span className="flex size-12 items-center justify-center rounded-control bg-accent-soft text-accent">
        <Icon name="search" />
      </span>
      <p className="text-fg-muted">{text}</p>
      {children}
    </Card>
  );
}
