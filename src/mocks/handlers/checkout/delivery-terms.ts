import { deliveryZoneOf } from "@/lib/pricing/delivery-zone-of";
import { MOCK_DELIVERY } from "@/mocks/data/content/delivery-zones";

// The fee rule and the delivery promise of a district.
export function deliveryTerms(districtCode: string) {
  const id = deliveryZoneOf(districtCode);
  const [inside, outside] = MOCK_DELIVERY.zones;
  const zone = id === "inside_dhaka" ? inside : outside;
  return {
    rule: { fee: zone.fee, freeFrom: MOCK_DELIVERY.freeShippingThreshold },
    delivery: {
      zone: zone.id,
      zoneName: zone.name,
      etaDays: { ...zone.etaDays },
    },
  };
}
