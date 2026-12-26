import { AddressBlock } from "./AddressBlock";
import { CourierInfo } from "./CourierInfo";
import { DeliveryTime } from "./DeliveryTime";
import { OrderHelp } from "./OrderHelp";
import { OrderLines } from "./OrderLines";
import { OrderTimeline } from "./OrderTimeline";
import { OrderTotals } from "./OrderTotals";
import type { OrderDetailsProps } from "@/types/components/features/orders";

const SECTION = "flex flex-col gap-3";
const HEADING = "text-lg font-bold";

// One whole order for its owner: progress, courier, address, items and totals. Used by the success
// page and by "My orders".
export function OrderDetails({ order, phone, t }: OrderDetailsProps) {
  return (
    <div className="flex flex-col gap-8">
      <section aria-labelledby="order-progress" className={SECTION}>
        <h2 id="order-progress" className={HEADING}>
          {t.progress}
        </h2>
        <OrderTimeline timeline={order.timeline} t={t} />
        {order.courier ? <CourierInfo courier={order.courier} t={t} /> : null}
      </section>
      <section aria-labelledby="deliver-to" className={SECTION}>
        <h2 id="deliver-to" className={HEADING}>
          {t.deliverTo}
        </h2>
        <AddressBlock address={order.address} />
        <DeliveryTime delivery={order.delivery} t={t} />
      </section>
      <section aria-labelledby="order-items" className={SECTION}>
        <h2 id="order-items" className={HEADING}>
          {t.items}
        </h2>
        <OrderLines lines={order.lines} t={t} />
        <OrderTotals pricing={order.pricing} t={t} />
      </section>
      <OrderHelp phone={phone} t={t} />
    </div>
  );
}
