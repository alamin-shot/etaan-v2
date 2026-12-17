import { z } from "zod";

import { DEMO_OAUTH_CHOICES } from "@/constants/auth/oauth";
import { newToken, tokenDigest } from "@/mocks/helpers/secure-token";
import { oauthProviderSchema } from "@/validations/api/auth/oauth-schemas";
import type { MockOauthCode } from "@/types/mocks/oauth";
import type { MockStore } from "@/types/mocks/store";

const TTL_S = 10 * 60;
const key = (code: string) => `auth/oauth-code/${tokenDigest(code)}`;

const codeSchema: z.ZodType<MockOauthCode> = z.object({
  provider: oauthProviderSchema,
  challenge: z.string(),
  choice: z.enum(DEMO_OAUTH_CHOICES),
});

export async function issueOauthCode(store: MockStore, record: MockOauthCode) {
  const code = newToken();
  await store.set(key(code), record, TTL_S);
  return code;
}

// The code's record, deleted on first use (a second use finds nothing).
export async function takeOauthCode(store: MockStore, code: string) {
  const parsed = codeSchema.safeParse(await store.get(key(code)));
  await store.del(key(code));
  return parsed.success ? parsed.data : null;
}
