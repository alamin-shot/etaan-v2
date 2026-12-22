import "server-only";

import { env } from "@/config/env";
import { phoneCodeOn } from "@/lib/checkout/phone-code-on";
import { serverPublicHttp } from "@/lib/http/server-public-http";
import type { DataSourceFetcher } from "@/types/data-source/request";
import type { MockStoreConfig } from "@/types/mocks/store";

const MOCK_STORE_DIR = ".mock-store";

// Proves to the backend that a call comes from our server (D-288).
const keyHeader = env.STOREFRONT_API_KEY && {
  "x-storefront-key": env.STOREFRONT_API_KEY,
};

const realBackend: DataSourceFetcher = async (request) => {
  const response = await serverPublicHttp.request({
    method: request.method,
    url: request.path,
    params: request.query,
    data: request.body,
    headers: { ...request.headers, ...keyHeader },
  });
  return { status: response.status, body: response.data };
};

// Real access-token lifetime: 15 min (D-088).
const DEFAULT_ACCESS_TTL_S = 15 * 60;

// A Vercel preview has no lasting disk, so its mock store lives in Upstash (env-rules.ts makes
// both variables required there, D-226); everywhere else it is the gitignored folder.
function mockStoreConfig(): MockStoreConfig {
  const url = env.UPSTASH_REDIS_REST_URL;
  const token = env.UPSTASH_REDIS_REST_TOKEN;
  if (env.VERCEL_ENV === "preview" && url && token) {
    return { kind: "redis", url, token };
  }
  return { kind: "file", dir: env.MOCK_STORE_DIR ?? MOCK_STORE_DIR };
}

// The ONLY mock/real switch in the app (D-001, §11.7). Deleting src/mocks means deleting the branch below.
export async function resolveDataSource(): Promise<DataSourceFetcher> {
  if (env.MOCK_BACKEND === "true") {
    const { createMockRouter } = await import("@/mocks/router");
    return createMockRouter({
      latencyMinMs: env.MOCK_LATENCY_MIN_MS ?? 0,
      latencyMaxMs: env.MOCK_LATENCY_MAX_MS ?? 0,
      faultRate: env.MOCK_FAULT_RATE ?? 0,
      now: env.MOCK_NOW,
      store: mockStoreConfig(),
      accessTtlSeconds: env.MOCK_ACCESS_TTL_S ?? DEFAULT_ACCESS_TTL_S,
      phoneCodes: phoneCodeOn(),
      otpCode: env.MOCK_OTP_CODE,
      totpCode: env.MOCK_TOTP_CODE,
    });
  }
  return realBackend;
}
