import { cn } from "@/lib/cn";
import type { FactsProps } from "@/types/components/shared/admin-page";

// Label and value pairs in a panel ("First order – 3 May 2026").
export function Facts({ items, className }: FactsProps) {
  return (
    <dl
      className={cn(
        "grid grid-cols-[auto_1fr] gap-x-6 gap-y-3 text-sm",
        className,
      )}
    >
      {items.map(({ label, value }) => (
        <div key={label} className="contents">
          <dt className="text-fg-muted">{label}</dt>
          <dd className="min-w-0 text-end break-words">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
