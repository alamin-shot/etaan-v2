import { FormAlert } from "@/components/shared/form";
import { OAUTH_PROVIDER_NAMES } from "@/constants/auth/oauth";
import { parseLoginReason } from "@/lib/auth/parse-login-reason";
import { parseOauthNotice } from "@/lib/auth/parse-oauth-notice";
import { fill } from "@/lib/text/fill";
import type { LoginNoticeProps } from "@/types/components/pages/auth";

const BOX = "bg-surface border border-border p-3";

// Why the visitor is here, as a polite notice: `?reason=expired` (D-236) or a provider sign-in
// that did not finish (`?error=&provider=`, D-243). A small dynamic hole (D-067 pattern): the rest
// of the page stays static, and the notice is in the first HTML, so nothing moves.
export async function LoginNotice({ t, searchParams }: LoginNoticeProps) {
  const params = await searchParams;
  const oauth = parseOauthNotice(params.error, params.provider);
  if (oauth) {
    const text = {
      oauth: t.oauthFailed,
      "oauth-unverified": t.oauthUnverified,
      "oauth-no-email": t.oauthNoEmail,
    }[oauth.error];
    const provider = OAUTH_PROVIDER_NAMES[oauth.provider];
    return (
      <FormAlert tone="error" className={BOX}>
        {fill(text, { provider })}
      </FormAlert>
    );
  }
  if (!parseLoginReason(params.reason)) return null;
  return (
    <FormAlert tone="info" className={BOX}>
      {t.expiredNotice}
    </FormAlert>
  );
}
