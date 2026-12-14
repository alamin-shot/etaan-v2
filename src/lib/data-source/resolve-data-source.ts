import "server-only";

import { env } from "@/config/env";
import { serverPublicHttp } from "@/lib/http/server-public-http";
import type { DataSourceFetcher } from "@/types/data-source/request";

const realBackend: DataSourceFetcher = async (request) => {
  const response = await serverPublicHttp.request({
    method: request.method,
    url: request.path,
    params: request.query,
    data: request.body,
    headers: request.headers,
  });
  return { status: response.status, body: response.data };
};

// The ONLY mock/real switch in the app (D-001, §11.7). Deleting src/mocks means deleting the branch below.
export async function resolveDataSource(): Promise<DataSourceFetcher> {
  if (env.MOCK_BACKEND === "true") {
    const { createMockRouter } = await import("@/mocks/router");
    return createMockRouter({
      latencyMinMs: env.MOCK_LATENCY_MIN_MS ?? 0,
      latencyMaxMs: env.MOCK_LATENCY_MAX_MS ?? 0,
      faultRate: env.MOCK_FAULT_RATE ?? 0,
      now: env.MOCK_NOW,
    });
  }
  return realBackend;
}
