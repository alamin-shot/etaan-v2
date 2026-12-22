import { toLocalPhone } from "@/lib/auth/to-bd-phone";
import { regionName } from "@/lib/geo/find-district";
import type { AddressBlockProps } from "@/types/components/features/orders";

// Who and where: name, phone, address and the delivery note.
export function AddressBlock({ address }: AddressBlockProps) {
  return (
    <address className="flex flex-col gap-1 text-sm break-words not-italic">
      <span className="font-medium">{address.name}</span>
      <span>{toLocalPhone(address.phone)}</span>
      {address.email ? <span>{address.email}</span> : null}
      <span>{address.street}</span>
      <span>
        {address.area}, {regionName(address.divisionCode, address.districtCode)}
      </span>
      {address.note ? (
        <span className="text-fg-muted">{address.note}</span>
      ) : null}
    </address>
  );
}
