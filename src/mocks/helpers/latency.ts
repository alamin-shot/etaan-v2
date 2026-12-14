import type { MockSettings } from "@/types/mocks/handler";

// Random delay between MOCK_LATENCY_MIN_MS and MOCK_LATENCY_MAX_MS, so loaders and races show up locally.
export function mockLatency({ latencyMinMs, latencyMaxMs }: MockSettings) {
  const span = Math.max(0, latencyMaxMs - latencyMinMs);
  const ms = latencyMinMs + Math.floor(Math.random() * (span + 1));
  if (ms === 0) return Promise.resolve();
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
}
