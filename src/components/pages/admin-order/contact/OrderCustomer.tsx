import { OrderContact } from "./OrderContact";
import { AddressBlock } from "@/components/features/orders";
import { Panel } from "@/components/shared/admin";
import type { OrderCustomerProps } from "@/types/components/pages/admin-order";

// Who gets the parcel and where; staff can correct it until it ships.
export function OrderCustomer({
  order,
  canEdit,
  t,
  tCheckout,
}: OrderCustomerProps) {
  const { id, version, address } = order;
  const shown = <AddressBlock address={address} />;
  return (
    <Panel
      id="order-customer"
      title={t.customer}
      description={order.guest ? t.guest : t.account}
    >
      <div className="p-5">
        {canEdit ? (
          <OrderContact
            order={{ id, version, address }}
            t={t}
            tCheckout={tCheckout}
          >
            {shown}
          </OrderContact>
        ) : (
          shown
        )}
      </div>
    </Panel>
  );
}
