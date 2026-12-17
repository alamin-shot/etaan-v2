import { z } from "zod";

import { personNameSchema } from "@/validations/api/account/profile-schemas";
import type { AuthMessages } from "@/types/forms/auth";

// The /account name form (D-247): the contract's name rule with the form's messages.
export const createNameFormSchema = (t: AuthMessages) =>
  z.object({
    firstName: personNameSchema(t.firstNameRequired),
    lastName: personNameSchema(t.lastNameRequired),
  });
