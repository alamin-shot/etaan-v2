import { Badge } from "@/components/ui/badge";
import type { AccountRowProps } from "@/types/components/pages/account";

// One account detail (D-247): label, value or "Not added", "Verified" when confirmed by a code.
export function AccountRow({
  label,
  value,
  t,
  verified,
  children,
}: AccountRowProps) {
  return (
    <div className="flex flex-col gap-3 border-b border-border py-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex min-w-0 flex-col gap-1">
          <h2 className="text-sm text-fg-muted">{label}</h2>
          <p className="break-words">{value ?? t.notAdded}</p>
        </div>
        {value && verified ? (
          <Badge variant="success" size="sm">
            {t.verified}
          </Badge>
        ) : null}
      </div>
      {children}
    </div>
  );
}
