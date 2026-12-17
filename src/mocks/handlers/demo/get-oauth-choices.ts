import { DEMO_OAUTH_CHOICES } from "@/constants/auth/oauth";
import { issueOauthCode } from "@/mocks/helpers/oauth-codes";
import { fail, ok } from "@/mocks/helpers/respond";
import { validateInput } from "@/mocks/helpers/validate-input";
import {
  demoOauthQuerySchema,
  oauthProviderSchema,
} from "@/validations/api/auth/oauth-schemas";
import type { MockHandler } from "@/types/mocks/handler";

// GET /demo/oauth/{p} (mock only, D-243): one fresh code per choice, each sent back to our
// callback with the original state, plus a "Cancel" link (error=access_denied, like Google).
export const getOauthChoices: MockHandler = async (
  request,
  { params, store },
) => {
  const provider = oauthProviderSchema.safeParse(params.provider);
  if (!provider.success) return fail(404, "NOT_FOUND", "Not found.");
  const input = validateInput(demoOauthQuerySchema, request.query);
  if (!input.ok) return input.response;
  const { state, redirect_uri, code_challenge } = input.value;
  const back = (extra: Record<string, string>) => {
    const url = new URL(redirect_uri);
    for (const [name, value] of Object.entries({ ...extra, state }))
      url.searchParams.set(name, value);
    return url.toString();
  };
  const choices = [];
  for (const choice of DEMO_OAUTH_CHOICES) {
    const code = await issueOauthCode(store, {
      provider: provider.data,
      challenge: code_challenge,
      choice,
    });
    choices.push({ choice, href: back({ code }) });
  }
  return ok({ choices, cancelHref: back({ error: "access_denied" }) });
};
