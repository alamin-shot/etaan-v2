import { hashPassword, verifyPassword } from "@/mocks/helpers/password-hash";

let dummyHash: Promise<string> | null = null;

// For unknown accounts (or accounts without a password) the mock still runs one scrypt compare,
// so a wrong email answers as slowly as a wrong password (no enumeration by timing, Part 3 §6).
export async function burnPasswordCheck(password: string) {
  dummyHash ??= hashPassword("not-a-real-password");
  await verifyPassword(password, await dummyHash);
  return false;
}
