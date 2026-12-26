import { CouriersData } from "./CouriersData";
import { DeliveryFrame } from "@/components/pages/admin-delivery/DeliveryFrame";

// /admin/delivery: who carries the parcels.
export function CouriersView() {
  return (
    <DeliveryFrame value="couriers">
      <CouriersData />
    </DeliveryFrame>
  );
}
