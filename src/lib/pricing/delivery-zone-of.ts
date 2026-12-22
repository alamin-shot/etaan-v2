import { INSIDE_DHAKA_DISTRICTS } from "@/config/business/delivery";

// The delivery zone of a district (D-081, D-083). Server only: the customer never picks the fee.
export const deliveryZoneOf = (districtCode: string) =>
  INSIDE_DHAKA_DISTRICTS.includes(districtCode)
    ? ("inside_dhaka" as const)
    : ("outside_dhaka" as const);
