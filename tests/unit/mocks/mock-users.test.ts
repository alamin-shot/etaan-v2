import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";

import { describe, expect, it } from "vitest";

import { DEMO_PASSWORD } from "@/mocks/data/users";
import { hashPassword, verifyPassword } from "@/mocks/helpers/password-hash";
import {
  ensureDemoUsers,
  findUserByEmail,
  findUserByPhone,
  toPublicUser,
} from "@/mocks/helpers/users";
import { createFileStore } from "@/mocks/store/file-store";
import { userSchema } from "@/validations/api/auth/user-schema";

const newStore = () =>
  createFileStore(mkdtempSync(path.join(tmpdir(), "mock-auth-")));

describe("mock passwords", () => {
  it("hashes with a salt and verifies only the right password", async () => {
    const a = await hashPassword("correct horse");
    expect(a).not.toContain("correct horse");
    expect(a).not.toBe(await hashPassword("correct horse"));
    expect(await verifyPassword("correct horse", a)).toBe(true);
    expect(await verifyPassword("wrong horse", a)).toBe(false);
    expect(await verifyPassword("x", "plain-text")).toBe(false);
  });
});

describe("demo users", () => {
  it("are seeded once and found by email or phone (case-insensitive email)", async () => {
    const store = newStore();
    await ensureDemoUsers(store);
    await ensureDemoUsers(store);
    const byEmail = await findUserByEmail(store, "DEMO@example.com");
    expect(byEmail?.id).toBe("u_demo_email");
    expect(
      await verifyPassword(DEMO_PASSWORD, byEmail?.passwordHash ?? ""),
    ).toBe(true);
    const byPhone = await findUserByPhone(store, "+8801711000001");
    expect(byPhone && toPublicUser(byPhone).profileComplete).toBe(false);
    expect(await findUserByEmail(store, "nobody@example.com")).toBeNull();
  });

  it("are exposed only as the contract User (no hash)", async () => {
    const store = newStore();
    await ensureDemoUsers(store);
    const record = await findUserByEmail(store, "demo@example.com");
    const user = record && toPublicUser(record);
    expect(userSchema.parse(user)).toMatchObject({ name: "Demo Customer" });
    expect(JSON.stringify(user)).not.toContain("scrypt");
  });
});
