import "server-only";

import { callDataSource } from "@/lib/data-source/call-data-source";
import { demoOauthResponseSchema } from "@/validations/api/auth/oauth-schemas";
import type { OauthProvider } from "@/types/auth/oauth";
import type { RawSearchParams } from "@/types/params/listing";

// Server: the demo provider page's links (D-243). Per request, never cached; mocks only.
export function getDemoOauthChoices(
  provider: OauthProvider,
  query: RawSearchParams,
) {
  const pick = (name: string) => {
    const value = query[name];
    return typeof value === "string" ? value : "";
  };
  return callDataSource(
    {
      method: "GET",
      path: `/demo/oauth/${provider}`,
      query: {
        state: pick("state"),
        redirect_uri: pick("redirect_uri"),
        code_challenge: pick("code_challenge"),
      },
    },
    demoOauthResponseSchema,
  );
}
