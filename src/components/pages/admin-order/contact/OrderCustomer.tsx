import { Suspense } from "react";

import { OrderContact } from "./OrderContact";
import { Panel } from "@/components/shared/admin";
import { OrderPerson } from "@/components/shared/admin/contact";
import { OrderMessages } from "@/components/shared/admin/orders/OrderMessages";
import type { OrderCustomerProps } from "@/types/components/pages/admin-order";

// Who gets the parcel, where, and how to reach them; staff can correct it until it ships.
export function OrderCustomer({
  order,
  canEdit,
  t: admin,
  tCheckout,
}: OrderCustomerProps) {
  const { order: t, contactButtons } = admin;
  const { id, version, address } = order;
  const shown = (
    <div className="flex flex-col gap-4">
      <OrderPerson address={address} t={contactButtons} />
      {address.phone ? (
        <Suspense>
          <OrderMessages order={order} admin={admin} />
        </Suspense>
      ) : null}
    </div>
  );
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
