"use client";

import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";

import { useOrderSave } from "./use-order-save";
import { useLazyZodResolver } from "@/hooks/form/use-lazy-zod-resolver";
import { addressFormValues, toAddress } from "@/lib/checkout/address-values";
import { loadAddressSchema } from "@/lib/checkout/schema-loaders";
import { districtOptions } from "@/lib/geo/region-options";
import type { OrderContactProps } from "@/types/components/pages/admin-order";
import type { AddressFormValues } from "@/types/forms/checkout";
import type { OrderContactApi } from "@/types/hooks/admin-orders";

const service = () => import("@/services/admin/orders");

// Correcting name, phone and address until the parcel ships (D-282 Q12): the checkout's own form.
export function useOrderContact({
  order,
  t,
  tCheckout,
}: Omit<OrderContactProps, "children">): OrderContactApi {
  const { pending, error, save } = useOrderSave(t);
  const [editing, setEditing] = useState(false);
  const resolver = useLazyZodResolver(loadAddressSchema, tCheckout);
  const saved = addressFormValues({ address: order.address, customer: null });
  const form = useForm<AddressFormValues>({ resolver, defaultValues: saved });
  const division = useWatch({ control: form.control, name: "divisionCode" });
  return {
    pending,
    error,
    editing,
    edit: () => {
      form.reset(saved);
      setEditing(true);
    },
    cancel: () => setEditing(false),
    form,
    districts: districtOptions(division),
    onSubmit: (values) => {
      const address = toAddress(values);
      if (!address) return;
      const { version } = order;
      save(
        async () =>
          (await service()).updateOrderContact(order.id, { version, address }),
        () => setEditing(false),
      );
    },
  };
}
