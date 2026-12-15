import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { EXPIRY_NOTICE_MS } from "@/constants/auth/session";
import { useSessionWatcher } from "@/hooks/auth/use-session-watcher";
import { loginUrl } from "@/lib/auth/login-url";
import { useSessionStoreBase } from "@/store/session/session-store";
import { useUiStoreBase } from "@/store/ui/ui-store";

const calls = vi.hoisted(() => ({ logout: [] as unknown[] }));
vi.mock("@/services/auth/logout", () => ({
  logout: async (body: unknown) => {
    calls.logout.push(body);
    return { ok: true, data: undefined };
  },
}));

describe("SessionWatcher (§12.7)", () => {
  it("builds the login URL with the locale and full returnTo", () => {
    expect(loginUrl("/bn/c/men", "?size=M")).toBe(
      "/bn/login?returnTo=%2Fbn%2Fc%2Fmen%3Fsize%3DM",
    );
    expect(loginUrl("/", "")).toBe("/en/login?returnTo=%2F");
  });

  it("on expiry: one toast, one logout {reason: expired}, then one navigation", async () => {
    vi.useFakeTimers();
    const assign = vi.fn();
    vi.stubGlobal("location", {
      pathname: "/en/account",
      search: "?tab=1",
      assign,
    });
    renderHook(() => useSessionWatcher("Signed out"));
    renderHook(() => useSessionWatcher("Signed out"));
    await act(async () => useSessionStoreBase.getState().expire());
    expect(useUiStoreBase.getState().toasts.map((t) => t.message)).toEqual([
      "Signed out",
    ]);
    expect(assign).not.toHaveBeenCalled();
    await act(() => vi.advanceTimersByTimeAsync(EXPIRY_NOTICE_MS));
    expect(calls.logout).toEqual([{ reason: "expired" }]);
    expect(assign).toHaveBeenCalledTimes(1);
    expect(assign).toHaveBeenCalledWith(
      "/en/login?returnTo=%2Fen%2Faccount%3Ftab%3D1",
    );
    vi.unstubAllGlobals();
    vi.useRealTimers();
  });
});
