import { describe, expect, it } from "vitest";

import en from "@/messages/en/auth.json";
import { createRegisterSchema } from "@/validations/auth/register-form-schema";

const schema = createRegisterSchema(en);
const base = {
  firstName: "Rafi",
  lastName: "Ahmed",
  email: "",
  phone: "",
  password: "quiet-river-42",
  acceptTerms: true,
};
const messages = (values: object) => {
  const parsed = schema.safeParse({ ...base, ...values });
  return parsed.success ? [] : parsed.error.issues.map((i) => i.message);
};

describe("register form (D-237)", () => {
  it("checks only the visible contact tab", () => {
    expect(messages({ contact: "email", email: "a@example.com" })).toEqual([]);
    expect(messages({ contact: "phone", phone: "01712345678" })).toEqual([]);
    expect(messages({ contact: "email", phone: "01712345678" })).toEqual([
      en.required,
    ]);
    expect(messages({ contact: "phone", phone: "0171" })).toEqual([
      en.phoneInvalid,
    ]);
  });

  it("uses the approved texts for password and terms", () => {
    expect(
      messages({
        contact: "email",
        email: "a@example.com",
        password: "short",
        acceptTerms: false,
      }),
    ).toEqual([en.passwordShort, en.termsRequired]);
  });
});
