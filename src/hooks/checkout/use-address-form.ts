"use client";

import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";

import { useCheckoutNavigation } from "./use-checkout-navigation";
import { useCartStore } from "@/hooks/store/use-cart-store";
import { useLazyZodResolver } from "@/hooks/form/use-lazy-zod-resolver";
import { cartBasket } from "@/lib/analytics/to-items";
import { toAddress } from "@/lib/checkout/address-values";
import { checkoutProblem } from "@/lib/checkout/checkout-problem";
import { loadAddressSchema } from "@/lib/checkout/schema-loaders";
import { districtOptions } from "@/lib/geo/region-options";
import { trackEvent } from "@/services/analytics/track-event";
import { selectCart } from "@/store/cart/cart-selectors";
import type {
  AddressFormValues,
  CheckoutMessages,
} from "@/types/forms/checkout";
import type { AddressFormApi } from "@/types/hooks/checkout";

const service = () => import("@/services/checkout/checkout");

// The address screen (L7). What was typed goes only to the server, never into the URL or the
// browser's storage (D-075); a refresh brings back the last saved address from there.
export function useAddressForm(
  checkoutId: string,
  defaultValues: AddressFormValues,
  t: CheckoutMessages,
): AddressFormApi {
  const { leaving, goTo } = useCheckoutNavigation();
  const resolver = useLazyZodResolver(loadAddressSchema, t);
  const form = useForm<AddressFormValues>({ resolver, defaultValues });
  const bag = useCartStore(selectCart);
  const [problem, setProblem] = useState<AddressFormApi["problem"]>(null);
  const division = useWatch({ control: form.control, name: "divisionCode" });
  return {
    form,
    districts: districtOptions(division),
    saving: form.formState.isSubmitting || leaving,
    problem,
    onSubmit: async (values) => {
      setProblem(null);
      const address = toAddress(values);
      if (!address) return;
      const result = await (await service()).saveAddress(checkoutId, address);
      if (result.ok) {
        trackEvent({ name: "add_shipping_info", params: cartBasket(bag) });
      }
      if (result.ok || result.error.code === "ALREADY_PLACED") {
        return goTo("payment", checkoutId);
      }
      setProblem(checkoutProblem(result.error.code, t));
    },
  };
}
