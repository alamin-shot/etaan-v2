import { Card } from "@/components/ui/card";
import { cn } from "@/lib/cn";
import type { PanelProps } from "@/types/components/shared/admin-panel";

// A titled card (plan 20): a strip with the title and grey description, then the content.
export function Panel({
  id,
  title,
  description,
  action,
  children,
  className,
}: PanelProps) {
  return (
    <section aria-labelledby={id} className={cn("min-w-0", className)}>
      <Card
        variant="outlined"
        padding="none"
        className="flex h-full flex-col shadow-sm"
      >
        <div className="flex items-start gap-3 border-b border-border px-5 py-4">
          <div className="me-auto min-w-0">
            <h2 id={id} className="text-sm font-semibold">
              {title}
            </h2>
            {description ? (
              <p className="text-xs text-fg-muted">{description}</p>
            ) : null}
          </div>
          {action}
        </div>
        {children}
      </Card>
    </section>
  );
}
