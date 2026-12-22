import { AddressForm } from "./AddressForm";
import { addressFormValues } from "@/lib/checkout/address-values";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { CheckoutScreenProps } from "@/types/components/pages/checkout";

// Screen 1 (L7): contact and address. Guests read that no account is needed (D-230).
export async function AddressScreen({ checkout, t }: CheckoutScreenProps) {
  const tAuth = await getDictionary("auth");
  return (
    <section aria-labelledby="address-title" className="flex flex-col gap-4">
      <h2 id="address-title" className="text-lg font-bold">
        {t.stepAddress}
      </h2>
      {checkout.customer ? null : (
        <p className="text-sm text-fg-muted">{tAuth.checkoutGuestText}</p>
      )}
      <AddressForm
        checkoutId={checkout.id}
        defaultValues={addressFormValues(checkout)}
        t={t}
      />
    </section>
  );
}
