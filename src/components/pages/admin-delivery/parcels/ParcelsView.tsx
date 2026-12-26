import { ParcelsData } from "./ParcelsData";
import { DeliveryFrame } from "@/components/pages/admin-delivery/DeliveryFrame";
import type { SearchViewProps } from "@/types/components/shared/admin-page";

// /admin/delivery/parcels: what is on its way, late ones first.
export function ParcelsView({ searchParams }: SearchViewProps) {
  return (
    <DeliveryFrame value="parcels">
      <ParcelsData searchParams={searchParams} />
    </DeliveryFrame>
  );
}
