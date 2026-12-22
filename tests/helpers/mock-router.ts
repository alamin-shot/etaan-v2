import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";

import { createMockRouter } from "@/mocks/router";
import type { MockSettings } from "@/types/mocks/handler";

// No latency, no random faults; a fixed clock so flash-sale results are stable. The mock store is a
// fresh temp folder per test file, never the project's `.mock-store/`.
export const MOCK_TEST_NOW = "2026-12-06T12:00:00+06:00";

export const TEST_MOCK_SETTINGS: MockSettings = {
  latencyMinMs: 0,
  latencyMaxMs: 0,
  faultRate: 0,
  now: MOCK_TEST_NOW,
  store: {
    kind: "file",
    dir: mkdtempSync(path.join(tmpdir(), "etaan-mock-")),
  },
  accessTtlSeconds: 15 * 60,
  phoneCodes: true,
  otpCode: "123456",
};

export const testRouter = createMockRouter(TEST_MOCK_SETTINGS);
