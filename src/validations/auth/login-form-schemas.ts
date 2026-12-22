import { z } from "zod";

import { toBdPhone } from "@/lib/auth/to-bd-phone";
import type { AuthMessages } from "@/types/forms/auth";

// Client-side form rules (§7.2); the server handlers validate again with the contract schemas.
// The contact form holds both fields; only the one for the chosen channel is checked (D-240).
export const createContactSchema = (t: AuthMessages) =>
  z
    .object({
      channel: z.enum(["sms", "email"]),
      phone: z.string().trim(),
      email: z.string().trim(),
    })
    .superRefine(({ channel, phone, email }, ctx) => {
      const value = channel === "sms" ? phone : email;
      const path = [channel === "sms" ? "phone" : "email"];
      if (!value)
        return ctx.addIssue({ code: "custom", path, message: t.required });
      const valid =
        channel === "sms"
          ? toBdPhone(value) !== null
          : z.email().max(254).safeParse(value).success;
      if (!valid) {
        const message = channel === "sms" ? t.phoneInvalid : t.emailInvalid;
        ctx.addIssue({ code: "custom", path, message });
      }
    });

export const createCodeSchema = (t: AuthMessages) =>
  z.object({
    code: z
      .string()
      .trim()
      .regex(/^\d{6}$/, t.codeInvalid),
    remember: z.boolean(),
  });
