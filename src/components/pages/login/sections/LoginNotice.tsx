import { FormAlert } from "@/components/shared/form";
import { parseLoginReason } from "@/lib/auth/parse-login-reason";
import type { LoginNoticeProps } from "@/types/components/pages/auth";

// Why the visitor is here (?reason=, D-236, D-237), as a polite notice. A small dynamic hole
// (D-067 pattern): the rest of the page stays static, and the notice is in the first HTML, so
// nothing moves when it appears.
export async function LoginNotice({ t, searchParams }: LoginNoticeProps) {
  const reason = parseLoginReason((await searchParams).reason);
  if (!reason) return null;
  const text = {
    expired: t.expiredNotice,
    "password-reset": t.passwordChangedNotice,
    "email-confirmed": t.emailConfirmedNotice,
  }[reason];
  return (
    <FormAlert tone="info" className="bg-surface border border-border p-3">
      {text}
    </FormAlert>
  );
}
