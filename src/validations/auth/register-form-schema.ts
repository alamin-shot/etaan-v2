import { z } from "zod";

import { toBdPhone } from "@/lib/auth/to-bd-phone";
import {
  emailField,
  newPasswordField,
} from "@/validations/auth/login-form-schemas";
import type { AuthMessages } from "@/types/forms/auth";

const name = (t: AuthMessages) => z.string().trim().min(1, t.required).max(80);

// Register (D-141, D-237): names, email OR mobile number (the visible tab), password, terms.
export const createRegisterSchema = (t: AuthMessages) =>
  z
    .object({
      firstName: name(t),
      lastName: name(t),
      contact: z.enum(["email", "phone"]),
      email: z.string(),
      phone: z.string(),
      password: newPasswordField(t),
      acceptTerms: z.boolean().refine(Boolean, t.termsRequired),
    })
    .superRefine((values, ctx) => {
      if (values.contact === "email") {
        const email = emailField(t).safeParse(values.email);
        if (!email.success) {
          const message = email.error.issues[0]?.message ?? t.emailInvalid;
          ctx.addIssue({ code: "custom", path: ["email"], message });
        }
        return;
      }
      if (!values.phone.trim()) {
        ctx.addIssue({ code: "custom", path: ["phone"], message: t.required });
      } else if (toBdPhone(values.phone) === null) {
        ctx.addIssue({
          code: "custom",
          path: ["phone"],
          message: t.phoneInvalid,
        });
      }
    });
