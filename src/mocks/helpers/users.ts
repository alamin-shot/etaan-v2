import { hashKey } from "@/lib/security/hash-key";
import { DEMO_USERS } from "@/mocks/data/users";
import { hashPassword } from "@/mocks/helpers/password-hash";
import { newId } from "@/mocks/helpers/secure-token";
import { idSchema, userRecordSchema } from "@/mocks/store/record-schemas";
import type { User } from "@/types/api/auth";
import type { MockUserRecord } from "@/types/mocks/auth";
import type { MockStore } from "@/types/mocks/store";

// Users are shared by every session; emails and phones are indexed by hash (no plain value in keys).
const SEED_KEY = "auth/seed-v1";
const userKey = (id: string) => `auth/users/${id}`;
const emailKey = async (email: string) => `auth/email/${await hashKey(email)}`;
const phoneKey = async (phone: string) => `auth/phone/${await hashKey(phone)}`;

export async function saveUser(store: MockStore, user: MockUserRecord) {
  await store.set(userKey(user.id), user);
  if (user.email) await store.set(await emailKey(user.email), user.id);
  if (user.phone) await store.set(await phoneKey(user.phone), user.id);
}

// Seeds the demo accounts once per store (again after the 7-day expiry on a preview).
export async function ensureDemoUsers(store: MockStore) {
  if ((await store.get(SEED_KEY)) === true) return;
  for (const { password, ...demo } of DEMO_USERS) {
    const passwordHash = password ? await hashPassword(password) : null;
    await saveUser(store, { ...demo, passwordHash });
  }
  await store.set(SEED_KEY, true);
}

// A new customer account (register or first phone sign-in, D-091).
export async function createUser(
  store: MockStore,
  fields: Omit<MockUserRecord, "id" | "createdAt">,
  now: Date,
) {
  const user = { ...fields, id: newId("u"), createdAt: now.toISOString() };
  await saveUser(store, user);
  return user;
}

export async function findUserById(store: MockStore, id: string) {
  const parsed = userRecordSchema.safeParse(await store.get(userKey(id)));
  return parsed.success ? parsed.data : null;
}

async function findByIndex(store: MockStore, key: string) {
  const id = idSchema.safeParse(await store.get(key));
  return id.success ? findUserById(store, id.data) : null;
}

export async function findUserByEmail(store: MockStore, email: string) {
  return findByIndex(store, await emailKey(email));
}

export async function findUserByPhone(store: MockStore, phone: string) {
  return findByIndex(store, await phoneKey(phone));
}

// The browser-safe view of a user (contract `User`): no hash, no internal fields.
export function toPublicUser(record: MockUserRecord): User {
  const name = [record.firstName, record.lastName].filter(Boolean).join(" ");
  return {
    id: record.id,
    firstName: record.firstName,
    lastName: record.lastName,
    name,
    email: record.email,
    phone: record.phone,
    emailVerified: record.emailVerified,
    phoneVerified: record.phoneVerified,
    profileComplete: Boolean(record.firstName && record.lastName),
    roles: ["customer"],
  };
}
