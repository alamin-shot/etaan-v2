import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";

import { describe, expect, it } from "vitest";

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

describe("demo users", () => {
  it("are seeded once and found by email or phone (case-insensitive email)", async () => {
    const store = newStore();
    await ensureDemoUsers(store);
    await ensureDemoUsers(store);
    const byEmail = await findUserByEmail(store, "DEMO@example.com");
    expect(byEmail?.id).toBe("u_demo_email");
    expect(byEmail).not.toHaveProperty("passwordHash");
    const byPhone = await findUserByPhone(store, "+8801711000001");
    expect(byPhone && toPublicUser(byPhone).profileComplete).toBe(false);
    expect(await findUserByEmail(store, "nobody@example.com")).toBeNull();
  });

  it("are exposed only as the contract User (no internal fields)", async () => {
    const store = newStore();
    await ensureDemoUsers(store);
    const record = await findUserByEmail(store, "demo@example.com");
    const user = record && toPublicUser(record);
    expect(userSchema.parse(user)).toMatchObject({ name: "Demo Customer" });
    expect(user).not.toHaveProperty("createdAt");
  });
});
