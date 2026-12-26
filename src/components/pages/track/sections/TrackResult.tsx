import {
  CourierInfo,
  OrderHelp,
  OrderTimeline,
} from "@/components/features/orders";
import { Button } from "@/components/ui/button";
import type { TrackResultProps } from "@/types/components/pages/track";

// Where the parcel is. No name, address or amount: anyone with the number and phone can see this.
export function TrackResult({ order, phone, t, onAgain }: TrackResultProps) {
  return (
    <section aria-labelledby="tracked" className="flex flex-col gap-4">
      <h2 id="tracked" className="text-lg font-bold">
        {t.orderNumber}: {order.number}
      </h2>
      <OrderTimeline timeline={order.timeline} t={t} />
      {order.courier ? <CourierInfo courier={order.courier} t={t} /> : null}
      <OrderHelp phone={phone} t={t} />
      <Button variant="outline" onClick={onAgain} className="self-start">
        {t.trackAnother}
      </Button>
    </section>
  );
}
