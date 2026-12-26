import { BlockActions } from "@/components/pages/admin-customer/forms/BlockActions";
import { Panel } from "@/components/shared/admin";
import { fill } from "@/lib/text/fill";
import type { CustomerBlockProps } from "@/types/components/pages/admin-customer";

// May this number order? Owner and Admin can change it (D-310 Q8).
export function CustomerBlock(props: CustomerBlockProps) {
  const { blocked, reason, canBlock } = props;
  const t = props.t.block;
  return (
    <Panel id="customer-block" title={t.heading}>
      <div className="flex flex-col items-start gap-4 p-5 text-sm">
        <p className="break-words">
          {blocked ? fill(t.closed, { reason: reason ?? "–" }) : t.open}
        </p>
        {canBlock ? <BlockActions {...props} /> : null}
      </div>
    </Panel>
  );
}
