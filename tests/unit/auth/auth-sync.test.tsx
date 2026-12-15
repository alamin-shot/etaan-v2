import { renderHook, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { authStoreWrapper } from "../../helpers/auth-store-wrapper";
import { useAuthSync } from "@/hooks/auth/use-auth-sync";
import type { AuthMessage } from "@/types/auth/broadcast";

const state = vi.hoisted(() => ({
  meCalls: 0,
  listener: null as ((message: AuthMessage) => void) | null,
}));
const user = {
  id: "u_1",
  firstName: "A",
  lastName: "B",
  name: "A B",
  email: null,
  phone: null,
  emailVerified: false,
  phoneVerified: true,
  profileComplete: true,
  roles: ["customer" as const],
};
vi.mock("@/services/auth/get-me", () => ({
  getMe: async () => {
    state.meCalls += 1;
    return { ok: true, data: { user, session: null } };
  },
}));
vi.mock("@/lib/auth/broadcast", () => ({
  subscribeAuthMessages: (listener: (message: AuthMessage) => void) => {
    state.listener = listener;
    return () => undefined;
  },
}));

beforeEach(() => {
  state.meCalls = 0;
  document.cookie = "sx=; max-age=0; path=/";
});

describe("auth state after load (D-227 Q1 B) and across tabs", () => {
  it("no session stamp → anonymous without any request", async () => {
    const { store, wrapper } = authStoreWrapper();
    renderHook(() => useAuthSync(), { wrapper });
    await waitFor(() => expect(store.getState().status).toBe("anonymous"));
    expect(state.meCalls).toBe(0);
  });

  it("session stamp → GET /auth/me fills the user", async () => {
    document.cookie = `sx=${Date.now() + 60_000}; path=/`;
    const { store, wrapper } = authStoreWrapper();
    renderHook(() => useAuthSync(), { wrapper });
    await waitFor(() => expect(store.getState().status).toBe("authenticated"));
    expect(store.getState().user?.id).toBe("u_1");
  });

  it("another tab logs out → signed out here; logs in → user loaded", async () => {
    document.cookie = `sx=${Date.now() + 60_000}; path=/`;
    const { store, wrapper } = authStoreWrapper();
    renderHook(() => useAuthSync(), { wrapper });
    await waitFor(() => expect(store.getState().status).toBe("authenticated"));
    state.listener?.("logout");
    expect(store.getState()).toMatchObject({ status: "anonymous", user: null });
    state.listener?.("login");
    await waitFor(() => expect(store.getState().status).toBe("authenticated"));
  });
});
