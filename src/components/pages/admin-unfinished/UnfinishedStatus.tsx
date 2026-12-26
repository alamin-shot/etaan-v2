import { Badge } from "@/components/ui/badge";
import { CHECKOUT_RESULT_BADGE } from "@/constants/admin/delivery";
import { fill } from "@/lib/text/fill";
import type { UnfinishedStatusProps } from "@/types/components/pages/admin-delivery";

// What came of it, and who called.
export function UnfinishedStatus({ row, t }: UnfinishedStatusProps) {
  const { results, by } = t.unfinished;
  return (
    <div className="flex flex-col items-start gap-1">
      <Badge variant={CHECKOUT_RESULT_BADGE[row.result]}>
        {results[row.result]}
      </Badge>
      {row.by ? (
        <span className="text-xs text-fg-muted">
          {fill(by, { name: row.by })}
        </span>
      ) : null}
    </div>
  );
}
