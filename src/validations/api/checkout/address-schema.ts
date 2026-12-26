import { z } from "zod";

import { ADDRESS_LIMITS } from "@/constants/checkout/checkout";
import { findDistrict } from "@/lib/geo/find-district";
import { personNameSchema } from "@/validations/api/account/profile-schemas";
import { bdPhoneSchema, emailSchema } from "@/validations/api/auth/fields";

// One line of free text: trimmed, no control characters.
export const lineSchema = (max: number, message?: string) =>
  z
    .string()
    .trim()
    .max(max, message)
    .regex(/^[^\p{Cc}]*$/u, message);

const text = (min: number, max: number) =>
  lineSchema(max).refine((value) => value.length >= min);

// The address on a saved order as staff read it: all of it can be empty once the customer's data is
// removed (D-332).
export const storedAddressSchema = z.object({
  name: z.string(),
  phone: z.string(),
  email: z.string().nullable(),
  divisionCode: z.string(),
  districtCode: z.string(),
  area: z.string(),
  street: z.string(),
  note: z.string(),
});

// PUT /checkout/{id}/address (D-081): the district must belong to the division. Email is optional
// (plan 22 §5). Stored on the server only (D-075).
export const addressSchema = z
  .object({
    name: personNameSchema(),
    phone: bdPhoneSchema,
    email: emailSchema.nullable(),
    divisionCode: z.string().max(40),
    districtCode: z.string().max(40),
    area: text(2, ADDRESS_LIMITS.area),
    street: text(3, ADDRESS_LIMITS.street),
    note: text(0, ADDRESS_LIMITS.note),
  })
  .refine((value) => findDistrict(value.divisionCode, value.districtCode), {
    path: ["districtCode"],
  });
