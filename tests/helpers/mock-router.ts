import { createMockRouter } from "@/mocks/router";

// No latency, no random faults; a fixed clock so flash-sale results are stable.
export const MOCK_TEST_NOW = "2026-12-06T12:00:00+06:00";

export const testRouter = createMockRouter({
  latencyMinMs: 0,
  latencyMaxMs: 0,
  faultRate: 0,
  now: MOCK_TEST_NOW,
});
