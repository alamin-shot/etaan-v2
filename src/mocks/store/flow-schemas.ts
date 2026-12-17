import { z } from "zod";

import { mailboxMessageSchema } from "@/validations/api/auth/mailbox-schemas";
import type { OtpRecord } from "@/types/mocks/auth-flows";

// Shapes of the auth-flow records in the mock store; every read is checked against them.
export const otpRecordSchema: z.ZodType<OtpRecord> = z.object({
  codeDigest: z.string(),
  tries: z.int().nonnegative(),
});

export const mailboxListSchema = z.array(mailboxMessageSchema);
