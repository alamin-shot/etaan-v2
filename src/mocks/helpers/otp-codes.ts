import { randomInt } from "node:crypto";

import { hashKey } from "@/lib/security/hash-key";
import { tokenDigest } from "@/mocks/helpers/secure-token";
import { otpRecordSchema } from "@/mocks/store/flow-schemas";
import type { OtpPurpose } from "@/types/api/auth";
import type { OtpCheck } from "@/types/mocks/auth-flows";
import type { MockStore } from "@/types/mocks/store";

// A code lives 10 minutes; a new one may be asked for after 60 s; 5 wrong tries end it (D-090).
export const OTP_TTL_S = 10 * 60;
export const OTP_RESEND_AFTER_S = 60;
const MAX_TRIES = 5;

// One code per purpose and address (a phone in E.164 or a lower-case email, D-240).
const key = async (purpose: OtpPurpose, address: string) =>
  `auth/otp/${purpose}/${await hashKey(address)}`;

// MOCK_OTP_CODE when set (D-078), otherwise a random code shown in the demo mailbox (D-239).
export async function issueOtp(
  store: MockStore,
  purpose: OtpPurpose,
  address: string,
  fixedCode?: string,
) {
  const code = fixedCode ?? String(randomInt(0, 1_000_000)).padStart(6, "0");
  await store.set(
    await key(purpose, address),
    { codeDigest: tokenDigest(code), tries: 0 },
    OTP_TTL_S,
  );
  return code;
}

export async function checkOtp(
  store: MockStore,
  purpose: OtpPurpose,
  address: string,
  code: string,
): Promise<OtpCheck> {
  const recordKey = await key(purpose, address);
  const parsed = otpRecordSchema.safeParse(await store.get(recordKey));
  if (!parsed.success) return "invalidated";
  if (parsed.data.codeDigest === tokenDigest(code)) {
    await store.del(recordKey);
    return "ok";
  }
  const tries = parsed.data.tries + 1;
  if (tries >= MAX_TRIES) {
    await store.del(recordKey);
    return "invalidated";
  }
  await store.set(recordKey, { ...parsed.data, tries }, OTP_TTL_S);
  return "incorrect";
}
