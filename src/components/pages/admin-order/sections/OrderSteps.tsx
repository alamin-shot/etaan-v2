import { StepLine } from "@/components/shared/admin";
import { Card } from "@/components/ui/card";
import { orderSteps } from "@/lib/admin/orders/order-steps";
import { staffTime } from "@/lib/date/staff-time";
import type { OrderStepsProps } from "@/types/components/pages/admin-order";

// Where the order is, at a glance. The full list with every time stays under "Progress".
export function OrderSteps({ order, t }: OrderStepsProps) {
  return (
    <Card variant="outlined" className="shadow-sm">
      <StepLine
        label={t.order.steps}
        steps={orderSteps(
          order,
          t.orders.delivery,
          (iso) => staffTime(iso, t.today).short,
        )}
      />
    </Card>
  );
}
