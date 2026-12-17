import { scrypt, timingSafeEqual } from "node:crypto";

import { permissionsForRole } from "@/lib/admin/permissions-for-role";
import { MOCK_STAFF } from "@/mocks/admin/staff/data";
import { themePreferenceSchema } from "@/mocks/admin/staff/schemas";
import type { Staff } from "@/types/api/admin/auth";
import type { MockStaffRecord } from "@/types/mocks/admin";
import type { MockStore } from "@/types/mocks/store";

// scrypt off the main thread; resolves with the 32-byte key.
const derive = (password: string, salt: Buffer) =>
  new Promise<Buffer>((resolve, reject) =>
    scrypt(password, salt, 32, (error, key) =>
      error ? reject(error) : resolve(key),
    ),
  );
const PREFS_TTL_S = 7 * 24 * 60 * 60;
const prefsKey = (staffId: string) => `admin/prefs/${staffId}`;

export const findStaffByEmail = (email: string) =>
  MOCK_STAFF.find((staff) => staff.email === email.trim().toLowerCase());

export const findStaffById = (id: string) =>
  MOCK_STAFF.find((staff) => staff.id === id);

// Constant-time compare. An unknown email still runs scrypt, so timing does not reveal it.
export async function passwordMatches(
  staff: MockStaffRecord | undefined,
  password: string,
) {
  const salt = Buffer.from(staff?.salt ?? "00".repeat(16), "hex");
  const derived = await derive(password, salt);
  if (!staff) return false;
  return timingSafeEqual(derived, Buffer.from(staff.hash, "hex"));
}

export async function saveTheme(
  store: MockStore,
  staffId: string,
  theme: Staff["theme"],
) {
  await store.set(prefsKey(staffId), { theme }, PREFS_TTL_S);
}

// The public profile: no salt or hash, permissions from the role matrix (D-149).
export async function toStaff(
  store: MockStore,
  record: MockStaffRecord,
): Promise<Staff> {
  const prefs = themePreferenceSchema.safeParse(
    await store.get(prefsKey(record.id)),
  );
  return {
    id: record.id,
    name: record.name,
    email: record.email,
    role: record.role,
    permissions: permissionsForRole(record.role),
    theme: prefs.success ? prefs.data.theme : null,
  };
}
