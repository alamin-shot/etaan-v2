import { toBdPhone } from "@/lib/auth/to-bd-phone";
import type { OtpTarget } from "@/types/api/auth";
import type { ContactFormValues } from "@/types/forms/auth";

// The contact form → where the code goes: the E.164 number or the trimmed email (D-240).
export function toOtpTarget(values: ContactFormValues): OtpTarget | null {
  if (values.channel === "email") {
    return { channel: "email", email: values.email.trim() };
  }
  const phone = toBdPhone(values.phone);
  return phone ? { channel: "sms", phone } : null;
}
