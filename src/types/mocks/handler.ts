import type { MockStore, MockStoreConfig } from "@/types/mocks/store";
import type {
  DataSourceFetcher,
  DataSourceRequest,
  HttpMethod,
  RawResponse,
} from "@/types/data-source/request";

// Mock knobs, read from env by the resolver and handed to the router (Part 2b §2).
export type MockSettings = {
  latencyMinMs: number;
  latencyMaxMs: number;
  faultRate: number;
  now?: string;
  store: MockStoreConfig;
  // Access-token lifetime (default 15 min, D-088) and the dev/demo OTP code (D-078, D-227).
  accessTtlSeconds: number;
  /** false = cash on delivery needs no phone code, as at launch (D-300). */
  phoneCodes: boolean;
  otpCode?: string;
  // Staff 2FA code (MOCK_TOTP_CODE, D-167); unset → the demo default.
  totpCode?: string;
};

// Per-request facts a handler may use: server time (MOCK_NOW aware), path params, the mock store
// and the settings (token lifetime, OTP code).
export type MockContext = {
  now: Date;
  params: Record<string, string>;
  store: MockStore;
  settings: MockSettings;
};

export type MockHandler = (
  request: DataSourceRequest,
  context: MockContext,
) => Promise<RawResponse> | RawResponse;

// ":name" matches one segment, "*name" the rest of the path (at least one segment).
export type MockRoute = {
  method: HttpMethod;
  pattern: string;
  handler: MockHandler;
};

export type CreateMockRouter = (settings: MockSettings) => DataSourceFetcher;
