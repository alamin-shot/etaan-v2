import type { ChangeValuesProps } from "@/types/components/pages/admin-activity";

// The values before and after. Without both the backend left them out on purpose
// (personal data, a cost), so this says only that it changed (D-342).
export function ChangeValues({
  change: { before, after },
  t,
}: ChangeValuesProps) {
  if (before === null && after === null)
    return <span className="font-medium">{t.changed}</span>;
  return (
    <>
      <span className="sr-only">{t.from} </span>
      <del className="text-fg-muted">{before || t.nothing}</del>
      <span aria-hidden="true"> → </span>
      <span className="sr-only"> {t.to} </span>
      <ins className="font-medium no-underline">{after || t.nothing}</ins>
    </>
  );
}
