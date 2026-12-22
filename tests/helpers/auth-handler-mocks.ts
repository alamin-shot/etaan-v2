import { NextRequest } from "next/server";

// Shared fakes for the BFF auth handler tests. Each test file wires them with vi.mock.
export const authState = {
  bot: false,
  limited: false,
  // Only these rule names say no (e.g. a site-wide cap), when `limited` is false.
  limitedRules: [] as string[],
  result: { ok: true, data: undefined } as unknown,
  calls: [] as unknown[],
};

export const fakes = {
  env: {
    env: {
      MOCK_BACKEND: "true",
      ORDERS_OPEN: "true",
      CUSTOMER_SIGN_IN: "true",
    },
  },
  publicEnv: { publicEnv: { NEXT_PUBLIC_SITE_URL: "https://etaan.test" } },
  botCheck: { isBotRequest: async () => authState.bot },
  rateLimiter: {
    rateLimit: async (rule: { name: string }) => ({
      allowed:
        !authState.limited && !authState.limitedRules.includes(rule.name),
      retryAfterSeconds: 60,
    }),
  },
  callDataSource: {
    callDataSource: async (request: unknown) => {
      authState.calls.push(request);
      return authState.result;
    },
  },
};

export const testTokens = {
  accessToken: "access-token",
  refreshToken: "refresh-token",
  accessExpiresAt: Date.now() + 900_000,
  refreshExpiresAt: Date.now() + 30 * 86_400_000,
  remember: true,
};

export const backendFailure = (status: number, code: string) => ({
  ok: false,
  error: { status, code, message: "x", isNetwork: false, isCancelled: false },
});

export function resetAuthState(result: unknown) {
  authState.bot = false;
  authState.limited = false;
  authState.limitedRules = [];
  authState.calls = [];
  authState.result = result;
}

export function authRequest(
  path: string,
  init: { body?: unknown; cookie?: string; origin?: string } = {},
) {
  return new NextRequest(`http://localhost/auth/${path}`, {
    method: init.body === undefined ? "GET" : "POST",
    body: init.body === undefined ? undefined : JSON.stringify(init.body),
    headers: {
      host: "localhost",
      origin: init.origin ?? "http://localhost",
      "content-type": "application/json",
      ...(init.cookie && { cookie: init.cookie }),
    },
  });
}

export const setCookies = (res: Response) =>
  res.headers.getSetCookie().join("\n");

// The Set-Cookie line for one cookie name ("" when the response does not set it).
export const cookieLine = (res: Response, name: string) =>
  res.headers.getSetCookie().find((line) => line.startsWith(`${name}=`)) ?? "";
