import { UnfinishedResult } from "./UnfinishedResult";
import { Button } from "@/components/ui/button";
import { orderNewHref } from "@/lib/admin/orders/orders-href";
import { uiText } from "@/lib/admin/ui-text";
import { fill } from "@/lib/text/fill";
import type { UnfinishedRowProps } from "@/types/components/pages/admin-delivery";

// "Make an order" with everything filled in, or what the customer said.
export function UnfinishedActions(props: UnfinishedRowProps) {
  const { row, canOrder, canSave, admin, t } = props;
  const u = t.unfinished;
  const { name } = row.address;
  if (row.result === "ordered") return null;
  return (
    <div className="flex flex-wrap gap-2">
      {canOrder ? (
        <Button
          href={orderNewHref({ checkout: row.id })}
          prefetch={false}
          size="sm"
          aria-label={fill(u.orderNamed, { name })}
        >
          {u.order}
        </Button>
      ) : null}
      {canSave ? (
        <UnfinishedResult
          key={row.version}
          row={{ id: row.id, version: row.version, address: row.address }}
          t={t}
          ui={uiText(admin)}
        />
      ) : null}
    </div>
  );
}
