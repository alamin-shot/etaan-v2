import { Button, buttonClasses } from "@/components/ui/button";
import { fill } from "@/lib/text/fill";
import type { BulkActionBarProps } from "@/types/components/shared/admin-list";

// Shown while rows are ticked (plan 07 §4): the count, the actions this role may use, and a way
// out. The caller passes only permitted actions; the server checks them again.
export function BulkActionBar({
  count,
  actions,
  onClear,
  t,
}: BulkActionBarProps) {
  if (count === 0) return null;
  return (
    <section
      aria-label={t.bulkActions}
      className="sticky bottom-4 z-20 flex flex-wrap items-center gap-3 rounded-card border border-border-strong bg-bg p-3 ps-5 shadow-lg"
    >
      <p role="status" className="me-auto text-sm font-medium">
        {fill(t.selected, { count: String(count) })}
      </p>
      {actions.map((action) =>
        action.href ? (
          <a
            key={action.id}
            href={action.href}
            {...(action.newTab
              ? { target: "_blank", rel: "noopener" }
              : { download: true })}
            className={buttonClasses({
              variant: "secondary",
              size: "sm",
              fullWidth: false,
            })}
          >
            {action.label}
          </a>
        ) : (
          <Button
            key={action.id}
            size="sm"
            variant={action.danger ? "danger" : "secondary"}
            onClick={action.onSelect}
          >
            {action.label}
          </Button>
        ),
      )}
      <Button size="sm" variant="ghost" onClick={onClear}>
        {t.clearSelection}
      </Button>
    </section>
  );
}
