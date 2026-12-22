import { z } from "zod";

import { ADDRESS_LIMITS } from "@/constants/checkout/checkout";
import { toBdPhone } from "@/lib/auth/to-bd-phone";
import { findDistrict } from "@/lib/geo/find-district";
import { personNameSchema } from "@/validations/api/account/profile-schemas";
import { lineSchema } from "@/validations/api/checkout/address-schema";
import type { CheckoutMessages } from "@/types/forms/checkout";

// The address form (L7): the contract's rules with the form's messages. The phone is typed in
// local form and sent as +880…; an empty email is fine. A district left over from another
// division counts as not chosen.
export const createAddressFormSchema = (t: CheckoutMessages) => {
  const required = (min: number, max: number, message: string) =>
    lineSchema(max, t.tooLong).refine((value) => value.length >= min, message);
  return z
    .object({
      name: personNameSchema(t.nameRequired),
      phone: z
        .string()
        .trim()
        .refine((value) => toBdPhone(value) !== null, t.phoneInvalid),
      email: z
        .string()
        .trim()
        .refine(
          (value) => !value || z.email().max(254).safeParse(value).success,
          t.emailInvalid,
        ),
      divisionCode: z.string().min(1, t.divisionRequired),
      districtCode: z.string(),
      area: required(2, ADDRESS_LIMITS.area, t.areaRequired),
      street: required(3, ADDRESS_LIMITS.street, t.streetRequired),
      note: lineSchema(ADDRESS_LIMITS.note, t.tooLong),
    })
    .refine((value) => findDistrict(value.divisionCode, value.districtCode), {
      path: ["districtCode"],
      message: t.districtRequired,
      when: () => true,
    });
};
