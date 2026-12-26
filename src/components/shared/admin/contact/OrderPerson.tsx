import { ContactButtons } from "./ContactButtons";
import { AddressBlock } from "@/components/features/orders";
import type { OrderPersonProps } from "@/types/components/shared/admin-order-person";

// Who gets the order and how to reach them, or that their data was removed (D-332).
export function OrderPerson({ address, t }: OrderPersonProps) {
  if (!address.phone) {
    return <p className="text-sm text-fg-muted">{t.removed}</p>;
  }
  return (
    <>
      <AddressBlock address={address} />
      <ContactButtons name={address.name} phone={address.phone} t={t} />
    </>
  );
}
