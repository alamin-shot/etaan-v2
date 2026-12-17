import { z } from "zod";

import {
  bdPhoneSchema,
  emailSchema,
  otpCodeSchema,
} from "@/validations/api/auth/fields";

// Add a phone or email to the signed-in account with a code (D-240, D-241):
// POST /account/contact/send { channel, phone | email } → { resendAfter }
// POST /account/contact/verify { channel, phone | email, code } → { user }
// 409 CONTACT_IN_USE when it belongs to another account (accounts are never merged).
const sms = { channel: z.literal("sms"), phone: bdPhoneSchema };
const email = { channel: z.literal("email"), email: emailSchema };

export const contactSendSchema = z.discriminatedUnion("channel", [
  z.object(sms),
  z.object(email),
]);

export const contactVerifySchema = z.discriminatedUnion("channel", [
  z.object({ ...sms, code: otpCodeSchema }),
  z.object({ ...email, code: otpCodeSchema }),
]);
