import { afterEach, describe, expect, it, vi } from "vitest";

import {
  adminGet,
  adminPost,
  dataOf,
  staffSignIn,
} from "../../helpers/mock-admin";

afterEach(() => vi.useRealTimers());

describe("mock staff sessions (D-162, D-150)", () => {
  it("refresh rotates, but never past 8 h from the sign-in (D-162)", async () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(new Date("2026-12-17T08:00:00Z"));
    const { tokens } = await staffSignIn();
    expect(tokens.refreshExpiresAt).toBe(Date.parse("2026-12-17T16:00:00Z"));
    vi.setSystemTime(new Date("2026-12-17T15:59:00Z"));
    const res = await adminPost("/admin/auth/refresh", {
      refreshToken: tokens.refreshToken,
    });
    expect(res.status).toBe(200);
    const next = dataOf<{ tokens: { refreshToken: string } }>(res.body).tokens;
    vi.setSystemTime(new Date("2026-12-17T16:00:01Z"));
    const late = await adminPost("/admin/auth/refresh", {
      refreshToken: next.refreshToken,
    });
    expect(late.status).toBe(401);
  });

  it("logout ends the sign-in and writes the audit log", async () => {
    const { tokens } = await staffSignIn("admin@staff.test");
    expect(
      (
        await adminPost("/admin/auth/logout", {
          refreshToken: tokens.refreshToken,
          reason: "user",
        })
      ).status,
    ).toBe(204);
    expect(
      (
        await adminPost("/admin/auth/refresh", {
          refreshToken: tokens.refreshToken,
        })
      ).status,
    ).toBe(401);
    const owner = await staffSignIn();
    const audit = await adminGet("/admin/audit", owner.tokens.accessToken);
    const actions = dataOf<{
      items: { action: string; actor: { id: string } }[];
    }>(audit.body).items;
    expect(
      actions.some(
        (item) => item.action === "signedOut" && item.actor.id === "stf_admin",
      ),
    ).toBe(true);
  });
});
