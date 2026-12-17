import { z } from "zod";

import { mailboxMessageSchema } from "@/validations/api/auth/mailbox-schemas";
import type {
  LinkRecord,
  OtpRecord,
  PendingRegistration,
} from "@/types/mocks/auth-flows";

// Shapes of the auth-flow records in the mock store; every read is checked against them.
export const otpRecordSchema: z.ZodType<OtpRecord> = z.object({
  codeDigest: z.string(),
  tries: z.int().nonnegative(),
});

export const linkRecordSchema: z.ZodType<LinkRecord> = z.object({
  userId: z.string(),
});

export const pendingRegistrationSchema: z.ZodType<PendingRegistration> =
  z.object({
    firstName: z.string(),
    lastName: z.string(),
    passwordHash: z.string(),
    acceptedTermsAt: z.string(),
  });

export const mailboxListSchema = z.array(mailboxMessageSchema);

export const familyListSchema = z.array(z.string());
