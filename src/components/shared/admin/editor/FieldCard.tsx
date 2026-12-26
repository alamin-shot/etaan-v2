import { Card } from "@/components/ui/card";
import type { FieldCardProps } from "@/types/components/shared/admin-editor";

// A group of fields in an editor, with its own heading.
export function FieldCard({ title, description, children }: FieldCardProps) {
  return (
    <Card variant="outlined" className="flex flex-col gap-5 shadow-sm">
      <div>
        <h2 className="text-sm font-semibold">{title}</h2>
        {description ? (
          <p className="text-xs text-fg-muted">{description}</p>
        ) : null}
      </div>
      {children}
    </Card>
  );
}
