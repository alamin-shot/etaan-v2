import { ChangeValues } from "./ChangeValues";
import { fieldName } from "@/lib/admin/activity/field-name";
import type { ChangeListProps } from "@/types/components/pages/admin-activity";

// "Price: ৳2,450 → ৳2,250" per changed field.
export function ChangeList({ kind, changes, t }: ChangeListProps) {
  if (changes.length === 0) return null;
  return (
    <ul className="flex flex-col gap-1 pt-1">
      {changes.map((change) => (
        <li key={change.field} className="break-words">
          <span className="text-fg-muted">
            {fieldName(kind, change.field, t)}:{" "}
          </span>
          <ChangeValues change={change} t={t} />
        </li>
      ))}
    </ul>
  );
}
