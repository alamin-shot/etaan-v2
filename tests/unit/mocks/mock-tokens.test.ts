import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";

import { afterEach, describe, expect, it, vi } from "vitest";

import { readDeviceSession } from "@/mocks/helpers/device-session";
import { rotateRefreshToken } from "@/mocks/helpers/token-rotation";
import { issueTokens, verifyAccessToken } from "@/mocks/helpers/tokens";
import { createFileStore } from "@/mocks/store/file-store";

const newStore = () =>
  createFileStore(mkdtempSync(path.join(tmpdir(), "mock-auth-")));
const TTL = 15 * 60;

afterEach(() => vi.useRealTimers());

describe("mock tokens", () => {
  it("issue → verify, and expire after the access lifetime", async () => {
    const store = newStore();
    const t = await issueTokens(store, {
      userId: "u_1",
      remember: true,
      accessTtlSeconds: TTL,
    });
    expect(await verifyAccessToken(store, t.accessToken)).toEqual({
      ok: true,
      userId: "u_1",
      expiresAt: t.accessExpiresAt,
    });
    expect(await verifyAccessToken(store, undefined)).toEqual({
      ok: false,
      reason: "missing",
    });
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(Date.now() + (TTL + 1) * 1000);
    expect(await verifyAccessToken(store, t.accessToken)).toEqual({
      ok: false,
      reason: "expired",
    });
  });

  it("rotate: the new pair works, the old refresh token works once only", async () => {
    const store = newStore();
    const first = await issueTokens(store, {
      userId: "u_1",
      remember: false,
      accessTtlSeconds: TTL,
    });
    const rotated = await rotateRefreshToken(store, first.refreshToken, TTL);
    expect(rotated.ok && rotated.tokens.remember).toBe(false);
    if (!rotated.ok) return;
    expect(
      await verifyAccessToken(store, rotated.tokens.accessToken),
    ).toMatchObject({ ok: true });
    // Same token again within 10 s (two tabs, a retry): the same new pair (D-236).
    expect(await rotateRefreshToken(store, first.refreshToken, TTL)).toEqual(
      rotated,
    );
    // Later reuse = it was copied: the whole sign-in is revoked.
    vi.useFakeTimers({ now: Date.now() + 10_001, toFake: ["Date"] });
    expect(await rotateRefreshToken(store, first.refreshToken, TTL)).toEqual({
      ok: false,
      reason: "reused",
    });
    expect(await verifyAccessToken(store, rotated.tokens.accessToken)).toEqual({
      ok: false,
      reason: "missing",
    });
    expect(
      await rotateRefreshToken(store, rotated.tokens.refreshToken, TTL),
    ).toEqual({ ok: false, reason: "invalid" });
  });

  it("never stores a usable token", async () => {
    const store = newStore();
    const spy = vi.spyOn(store, "set");
    const t = await issueTokens(store, {
      userId: "u_1",
      remember: true,
      accessTtlSeconds: TTL,
    });
    const written = JSON.stringify(spy.mock.calls);
    expect(written).not.toContain(t.accessToken);
    expect(written).not.toContain(t.refreshToken);
  });
});

describe("device session cookie", () => {
  it("reads a well-formed cart_sid only", () => {
    const id = "0f8fad5b-d9cb-469f-a165-70867728950e";
    expect(readDeviceSession(`a=1; cart_sid=${id}`)).toBe(id);
    expect(readDeviceSession("cart_sid=../../x")).toBeNull();
    expect(readDeviceSession(undefined)).toBeNull();
  });
});
