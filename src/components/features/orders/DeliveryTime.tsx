import { fill } from "@/lib/text/fill";
import type { DeliveryTimeProps } from "@/types/components/features/orders";

// "1–2 days, Inside Dhaka": the zone comes from the district, on the server (D-081).
export function DeliveryTime({ delivery, t }: DeliveryTimeProps) {
  const { min, max } = delivery.etaDays;
  return (
    <p className="text-sm">
      {fill(t.days, { min, max, zone: delivery.zoneName })}
    </p>
  );
}
