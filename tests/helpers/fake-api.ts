import type { AxiosAdapter, InternalAxiosRequestConfig } from "axios";

import type * as CreateHttpClient from "@/lib/http/create-http-client";

import { useSessionStoreBase } from "@/store/session/session-store";

// A fake server behind the real browser axios instances (interceptors included; wire it with
// vi.mock of create-http-client). Business requests
// answer 401 TOKEN_EXPIRED until they are replayed; /auth/refresh answers `refreshStatus`.
export const api = {
  refreshCalls: 0,
  refreshStatuses: [] as number[],
  replayed: [] as string[],
  alwaysExpired: new Set<string>(),
};

const reply = (
  config: InternalAxiosRequestConfig,
  status: number,
  data?: unknown,
) => Promise.resolve({ config, status, data, headers: {}, statusText: "" });
const expired = { error: { status: 401, code: "TOKEN_EXPIRED", message: "x" } };
const ended = { error: { status: 401, code: "UNAUTHENTICATED", message: "x" } };

export const setStamp = (stamp: number | null) => {
  document.cookie =
    stamp === null ? "sx=; max-age=0; path=/" : `sx=${stamp}; path=/`;
};

export const fakeApi: AxiosAdapter = async (config) => {
  const url = config.url ?? "";
  if (url === "/auth/refresh") {
    api.refreshCalls += 1;
    await new Promise((resolve) => setTimeout(resolve, 10));
    const status = api.refreshStatuses.shift() ?? 204;
    if (status === 204) setStamp(Date.now() + 900_000);
    return reply(config, status, status === 204 ? undefined : ended);
  }
  if (url === "/revoked") return reply(config, 401, ended);
  if (
    url.startsWith("/auth/") ||
    api.alwaysExpired.has(url) ||
    !config.retried
  ) {
    return reply(config, 401, expired);
  }
  api.replayed.push(url);
  return reply(config, 200, { data: { url } });
};

export function installFakeApi() {
  api.refreshCalls = 0;
  api.refreshStatuses = [];
  api.replayed = [];
  api.alwaysExpired.clear();
  setStamp(Date.now() - 1000);
  useSessionStoreBase.setState({ status: "active", refreshStartedAt: null });
}

// Module factory for vi.mock("@/lib/http/create-http-client"): every client gets the fake server.
export const withFakeAdapter = (real: typeof CreateHttpClient) => ({
  createHttpClient: (baseURL: string | undefined) => {
    const client = real.createHttpClient(baseURL);
    client.defaults.adapter = fakeApi;
    return client;
  },
});
