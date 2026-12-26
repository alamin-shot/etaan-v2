import { fieldName } from "@/lib/admin/activity/field-name";
import type { ChangeListProps } from "@/types/components/pages/admin-activity";

// "Price: ৳2,450 → ৳2,250" per changed field.
export function ChangeList({ changes, t }: ChangeListProps) {
  if (changes.length === 0) return null;
  return (
    <ul className="flex flex-col gap-1 pt-1">
      {changes.map(({ field, before, after }) => (
        <li key={field} className="break-words">
          <span className="text-fg-muted">{fieldName(field, t.fields)}: </span>
          <span className="sr-only">{t.from} </span>
          <del className="text-fg-muted">{before || t.nothing}</del>
          <span aria-hidden="true"> → </span>
          <span className="sr-only"> {t.to} </span>
          <ins className="font-medium no-underline">{after || t.nothing}</ins>
        </li>
      ))}
    </ul>
  );
}
