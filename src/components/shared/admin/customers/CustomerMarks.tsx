import { Badge } from "@/components/ui/badge";
import type { CustomerMarksProps } from "@/types/components/pages/admin-customer";

const GROUP_BADGE = {
  new: "pill-neutral",
  regular: "pill-neutral",
  best: "pill-success",
  risky: "pill-warning",
} as const;

// "Blocked", the group and the tags of a customer; nothing when there are none.
export function CustomerMarks({ row, t }: CustomerMarksProps) {
  const { blocked, group, tags = [] } = row;
  if (!blocked && !group && !tags.length) return null;
  return (
    <span className="flex flex-wrap gap-1.5">
      {blocked ? <Badge variant="warning">{t.blocked}</Badge> : null}
      {group ? (
        <Badge variant={GROUP_BADGE[group]}>{t.group[group]}</Badge>
      ) : null}
      {tags.map((tag) => (
        <Badge key={tag} variant="pill-neutral">
          {tag}
        </Badge>
      ))}
    </span>
  );
}
