import type { MockCheckoutCall } from "@/types/mocks/checkout";

// Cash on delivery needs a confirmed phone (D-049): by a code in this checkout, or because the
// signed-in customer already confirmed that same number (D-282 Q5).
// Without an SMS service no confirmation is asked for (D-300).
export function phoneConfirmed({ record, owner, context }: MockCheckoutCall) {
  const phone = record.address?.phone;
  if (!phone) return false;
  if (!context.settings.phoneCodes) return true;
  if (record.verifiedPhone === phone) return true;
  return Boolean(owner.user?.phoneVerified && owner.user.phone === phone);
}
