import { z } from "zod";

// A person's name (D-247): 1–50 characters after trimming, letters of any language plus space,
// dot, hyphen and apostrophe, starting with a letter. The same rule in the browser form, the BFF
// and the mock; the form passes its own message.
const NAME = /^[\p{L}\p{M}][\p{L}\p{M} .'-]*$/u;

export const personNameSchema = (message?: string) =>
  z.string().trim().min(1, message).max(50, message).regex(NAME, message);

// PATCH /account/profile { firstName, lastName } → { user } (pending backend agreement, D-247).
export const profileUpdateSchema = z.object({
  firstName: personNameSchema(),
  lastName: personNameSchema(),
});
