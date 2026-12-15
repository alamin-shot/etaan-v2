import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { useSessionWatcher } from "@/hooks/auth/use-session-watcher";
import { loginUrl } from "@/lib/auth/login-url";
import { useSessionStoreBase } from "@/store/session/session-store";

const calls = vi.hoisted(() => ({ logout: [] as unknown[] }));
vi.mock("@/services/auth/logout", () => ({
  logout: async (body: unknown) => {
    calls.logout.push(body);
    return { ok: true, data: undefined };
  },
}));

describe("SessionWatcher (§12.7, D-236)", () => {
  it("builds the login URL with the locale, full returnTo and an optional reason", () => {
    expect(loginUrl("/bn/c/men", "?size=M")).toBe(
      "/bn/login?returnTo=%2Fbn%2Fc%2Fmen%3Fsize%3DM",
    );
    expect(loginUrl("/", "", "expired")).toBe(
      "/en/login?returnTo=%2F&reason=expired",
    );
  });

  it("on expiry: one logout {reason: expired}, then at once one navigation", async () => {
    const assign = vi.fn();
    vi.stubGlobal("location", {
      pathname: "/en/account",
      search: "?tab=1",
      assign,
    });
    renderHook(() => useSessionWatcher());
    renderHook(() => useSessionWatcher());
    await act(async () => useSessionStoreBase.getState().expire());
    await vi.waitFor(() => expect(assign).toHaveBeenCalledTimes(1));
    expect(calls.logout).toEqual([{ reason: "expired" }]);
    expect(assign).toHaveBeenCalledWith(
      "/en/login?returnTo=%2Fen%2Faccount%3Ftab%3D1&reason=expired",
    );
    vi.unstubAllGlobals();
  });
});
