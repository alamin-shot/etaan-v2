import { mkdtempSync, readdirSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";

import { afterEach, describe, expect, it, vi } from "vitest";

import { createFileStore } from "@/mocks/store/file-store";
import { createRedisStore } from "@/mocks/store/redis-store";
import { MAX_TTL_SECONDS } from "@/mocks/store/store-key";
import type { MockStore, RedisLike } from "@/types/mocks/store";

function fakeRedis() {
  const data = new Map<string, { value: string; ex: number }>();
  const redis: RedisLike = {
    get: async (key) => data.get(key)?.value ?? null,
    set: async (key, value, options) =>
      data.set(key, { value, ex: options.ex }),
    del: async (key) => data.delete(key),
  };
  return { redis, data };
}

const backends: [string, () => MockStore][] = [
  ["file", () => createFileStore(mkdtempSync(path.join(tmpdir(), "mock-")))],
  ["redis", () => createRedisStore(fakeRedis().redis)],
];

afterEach(() => vi.useRealTimers());

describe.each(backends)("mock store (%s)", (_name, make) => {
  it("stores, reads and deletes JSON values", async () => {
    const store = make();
    await store.set("auth/users/u_1", { id: "u_1", tags: ["a"] });
    expect(await store.get("auth/users/u_1")).toEqual({
      id: "u_1",
      tags: ["a"],
    });
    await store.del("auth/users/u_1");
    expect(await store.get("auth/users/u_1")).toBeUndefined();
  });

  it("refuses keys that could leave the store", async () => {
    const store = make();
    await expect(store.set("../etc/passwd", 1)).rejects.toThrow(/Invalid/);
    await expect(store.get("a//b")).rejects.toThrow(/Invalid/);
    await expect(store.get("a/b.json")).rejects.toThrow(/Invalid/);
  });
});

describe("file store", () => {
  it("drops entries after their lifetime and leaves no temp files", async () => {
    const dir = mkdtempSync(path.join(tmpdir(), "mock-"));
    const store = createFileStore(dir);
    await store.set("otp/x", { code: "1" }, 60);
    expect(await store.get("otp/x")).toEqual({ code: "1" });
    expect(readdirSync(path.join(dir, "otp"))).toEqual(["x.json"]);
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(Date.now() + 61_000);
    expect(await store.get("otp/x")).toBeUndefined();
  });

  it("survives a restart (a new store on the same folder)", async () => {
    const dir = mkdtempSync(path.join(tmpdir(), "mock-"));
    await createFileStore(dir).set("auth/seed-v1", true);
    expect(await createFileStore(dir).get("auth/seed-v1")).toBe(true);
  });
});

describe("redis store", () => {
  it("prefixes keys and caps every lifetime at 7 days (D-226)", async () => {
    const { redis, data } = fakeRedis();
    const store = createRedisStore(redis);
    await store.set("auth/users/u_1", 1);
    await store.set("otp/x", 1, 30);
    expect(data.get("mock:auth:users:u_1")?.ex).toBe(MAX_TTL_SECONDS);
    expect(data.get("mock:otp:x")?.ex).toBe(30);
  });
});
