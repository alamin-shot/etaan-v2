import { z } from "zod";

import { CUSTOMER_LIMITS as MAX } from "@/constants/admin/customers";
import { toTags } from "@/lib/admin/customers/tags";
import { toBdPhone } from "@/lib/auth/to-bd-phone";
import { personNameSchema } from "@/validations/api/account/profile-schemas";
import type { CustomerErrors } from "@/types/forms/admin-customer";

const base = (t: CustomerErrors) => ({
  name: personNameSchema(t.name),
  email: z.email(t.email).or(z.literal("")),
  tags: z.string().refine((text) => {
    const tags = toTags(text);
    return (
      tags.length <= MAX.tags && tags.every((tag) => tag.length <= MAX.tag)
    );
  }, t.tags),
});

export const createCustomerEditSchema = (t: CustomerErrors) =>
  z.object(base(t));

// The number as typed (01…); the service gets it with +880.
export const createCustomerNewSchema = (t: CustomerErrors) =>
  z.object({
    ...base(t),
    phone: z.string().refine((text) => toBdPhone(text) !== null, t.phone),
  });
