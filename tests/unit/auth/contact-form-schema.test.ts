import { describe, expect, it } from "vitest";

import messages from "@/messages/en/auth.json";
import { toOtpTarget } from "@/lib/auth/to-otp-target";
import { createContactSchema } from "@/validations/auth/login-form-schemas";

const schema = createContactSchema(messages);
const errorsOf = (values: object) => {
  const result = schema.safeParse({ phone: "", email: "", ...values });
  return result.success ? [] : result.error.issues.map((i) => i.message);
};

// The sign-in contact form (D-240): only the chosen channel's field is checked.
describe("contact form schema", () => {
  it("SMS checks the number only", () => {
    expect(errorsOf({ channel: "sms", phone: "01712345678" })).toEqual([]);
    expect(errorsOf({ channel: "sms", phone: "0123" })).toEqual([
      messages.phoneInvalid,
    ]);
    expect(errorsOf({ channel: "sms" })).toEqual([messages.required]);
  });

  it("email checks the email only", () => {
    expect(errorsOf({ channel: "email", email: "a@example.com" })).toEqual([]);
    expect(errorsOf({ channel: "email", email: "nope" })).toEqual([
      messages.emailInvalid,
    ]);
  });

  it("turns the form into where the code goes", () => {
    const base = { phone: "01712345678", email: " a@example.com " };
    expect(toOtpTarget({ ...base, channel: "sms" })).toEqual({
      channel: "sms",
      phone: "+8801712345678",
    });
    expect(toOtpTarget({ ...base, channel: "email" })).toEqual({
      channel: "email",
      email: "a@example.com",
    });
  });
});
