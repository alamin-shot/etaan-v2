import { finishOauth } from "@/mocks/handlers/auth/oauth-finish";
import { takeOauthCode } from "@/mocks/helpers/oauth-codes";
import { fail, ok } from "@/mocks/helpers/respond";
import { validateInput } from "@/mocks/helpers/validate-input";
import { pkceChallenge } from "@/lib/auth/pkce";
import {
  oauthCallbackRequestSchema,
  oauthProviderSchema,
  oauthStartRequestSchema,
} from "@/validations/api/auth/oauth-schemas";
import type { MockHandler } from "@/types/mocks/handler";

const notFound = () => fail(404, "NOT_FOUND", "Not found.");

// POST /auth/oauth/{p}/start → { url }: the demo provider page stands in for Google/Facebook.
export const startOauth: MockHandler = async (request, { params }) => {
  const provider = oauthProviderSchema.safeParse(params.provider);
  if (!provider.success) return notFound();
  const input = validateInput(oauthStartRequestSchema, request.body);
  if (!input.ok) return input.response;
  const query = new URLSearchParams({
    state: input.value.state,
    redirect_uri: input.value.redirectUri,
    code_challenge: input.value.codeChallenge,
  });
  return ok({ url: `/demo/oauth/${provider.data}?${query}` });
};

// POST /auth/oauth/{p}/callback → { user, isNew, tokens }. The code works once, for its own
// provider, and only with the verifier whose S256 hash it was issued for (PKCE).
export const callbackOauth: MockHandler = async (request, context) => {
  const provider = oauthProviderSchema.safeParse(context.params.provider);
  if (!provider.success) return notFound();
  const input = validateInput(oauthCallbackRequestSchema, request.body);
  if (!input.ok) return input.response;
  const record = await takeOauthCode(context.store, input.value.code);
  if (
    !record ||
    record.provider !== provider.data ||
    record.challenge !== pkceChallenge(input.value.codeVerifier)
  ) {
    return fail(400, "OAUTH_FAILED", "Sign-in could not be completed.");
  }
  return finishOauth(context, record);
};
