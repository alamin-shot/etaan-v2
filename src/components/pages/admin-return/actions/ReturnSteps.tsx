import { ReturnAction } from "./ReturnAction";
import { Panel } from "@/components/shared/admin";
import { Button } from "@/components/ui/button";
import { orderHref } from "@/lib/admin/orders/orders-href";
import { returnSteps, stepPermission } from "@/lib/admin/returns/return-steps";
import type { ReturnStepsProps } from "@/types/components/pages/admin-return";

// The buttons for what may happen next; the server checks every step again.
export function ReturnSteps({ item, permissions, t, ui }: ReturnStepsProps) {
  const d = t.detail;
  const steps = returnSteps(item);
  const allowed = steps.filter((step) =>
    permissions.includes(stepPermission(step)),
  );
  const waiting = steps.includes("decide") && !allowed.length;
  const text = steps.length ? (waiting ? d.waiting : d.notAllowed) : d.none;
  return (
    <Panel id="return-steps" title={d.next}>
      <div className="flex flex-col items-start gap-3 p-5 text-sm">
        {allowed.length ? null : <p className="text-fg-muted">{text}</p>}
        {allowed.map((step) => (
          <ReturnAction key={step} step={step} item={item} t={t} ui={ui} />
        ))}
        {item.exchangeOrderId ? (
          <Button
            href={orderHref(item.exchangeOrderId)}
            prefetch={false}
            variant="outline"
            size="sm"
          >
            {d.exchangeOrder}
          </Button>
        ) : null}
      </div>
    </Panel>
  );
}
