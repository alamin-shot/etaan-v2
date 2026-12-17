import { hashKey } from "@/lib/security/hash-key";
import { OTP_TTL_S } from "@/mocks/helpers/otp-codes";
import { pendingRegistrationSchema } from "@/mocks/store/flow-schemas";
import type { PendingRegistration } from "@/types/mocks/auth-flows";
import type { MockStore } from "@/types/mocks/store";

// A phone sign-up waits here, as long as its SMS code lives (D-237).
const key = async (phone: string) => `auth/pending/${await hashKey(phone)}`;

export async function savePending(
  store: MockStore,
  phone: string,
  pending: PendingRegistration,
) {
  await store.set(await key(phone), pending, OTP_TTL_S);
}

export async function takePending(store: MockStore, phone: string) {
  const recordKey = await key(phone);
  const parsed = pendingRegistrationSchema.safeParse(
    await store.get(recordKey),
  );
  if (!parsed.success) return null;
  await store.del(recordKey);
  return parsed.data;
}

export async function hasPending(store: MockStore, phone: string) {
  const value = await store.get(await key(phone));
  return pendingRegistrationSchema.safeParse(value).success;
}
