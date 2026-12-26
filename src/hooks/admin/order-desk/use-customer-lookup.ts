"use client";

import { useEffect, useState } from "react";
import { useFormContext, useWatch } from "react-hook-form";

import { toBdPhone } from "@/lib/auth/to-bd-phone";
import { addressFormValues } from "@/lib/checkout/address-values";
import type { PhoneLookup } from "@/types/api/admin/order-desk";
import type { OrderNewValues } from "@/types/forms/admin-order-desk";
import type { CustomerLookupState } from "@/types/hooks/admin-order-desk";

const service = () => import("@/services/admin/order-desk");

// A whole phone number finds its customer. The number goes in the request's body, never in an
// address. A lookup that fails says nothing: the order can be made without it.
export function useCustomerLookup(): CustomerLookupState {
  const { control, reset, getValues } = useFormContext<OrderNewValues>();
  const phone = toBdPhone(useWatch({ control, name: "phone" }));
  const [found, setFound] = useState<{
    phone: string;
    customer: PhoneLookup;
  }>();
  useEffect(() => {
    if (!phone) return;
    let active = true;
    const load = async () => {
      const result = await (await service()).findCustomer(phone);
      if (active && result.ok)
        setFound({ phone, customer: result.data.customer });
    };
    void load();
    return () => {
      active = false;
    };
  }, [phone]);
  const customer = found?.phone === phone ? found.customer : null;
  const address = customer?.address;
  return {
    customer,
    useAddress: address
      ? () =>
          reset(
            {
              ...getValues(),
              ...addressFormValues({ address, customer: null }),
            },
            { keepDefaultValues: true, keepSubmitCount: true },
          )
      : null,
  };
}
