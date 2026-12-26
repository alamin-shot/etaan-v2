import type { RowCardProps } from "@/types/components/shared/admin-page";

// A row of a list as a card on a phone: name and badge, then a line of details.
export function RowCard({ title, side, details = [], children }: RowCardProps) {
  const shown = details.filter((detail) => detail !== null && detail !== "");
  return (
    <div className="flex min-w-0 flex-col gap-2">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">{title}</div>
        {side ? <div className="shrink-0">{side}</div> : null}
      </div>
      {shown.length ? (
        <ul className="flex flex-wrap gap-x-3 text-fg-muted">
          {shown.map((detail, index) => (
            <li key={index}>{detail}</li>
          ))}
        </ul>
      ) : null}
      {children}
    </div>
  );
}
