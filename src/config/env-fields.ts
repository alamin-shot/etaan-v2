import { z } from "zod";

// Empty values from .env files count as "not set".
const blankToUndefined = (value: unknown) => (value === "" ? undefined : value);

export const optionalInt = (min: number, max: number) =>
  z.preprocess(
    blankToUndefined,
    z.coerce.number().int().min(min).max(max).optional(),
  );

export const optionalRate = z.preprocess(
  blankToUndefined,
  z.coerce.number().min(0).max(1).optional(),
);

export const optionalDateTime = z.preprocess(
  blankToUndefined,
  z.iso.datetime({ offset: true }).optional(),
);

export const optionalString = z.preprocess(
  blankToUndefined,
  z.string().min(1).optional(),
);

// Mock-only knobs (Part 2b §2). Ignored when MOCK_BACKEND=false.
export const mockEnvFields = {
  MOCK_LATENCY_MIN_MS: optionalInt(0, 10_000),
  MOCK_LATENCY_MAX_MS: optionalInt(0, 10_000),
  MOCK_FAULT_RATE: optionalRate,
  MOCK_NOW: optionalDateTime,
  // Development/demo only (refused in production): fixed OTP code (D-078) and a short access-token
  // lifetime for manual refresh testing; default is the real 15 min (D-088, D-227).
  MOCK_OTP_CODE: z.preprocess(
    blankToUndefined,
    z
      .string()
      .regex(/^\d{6}$/)
      .optional(),
  ),
  MOCK_ACCESS_TTL_S: optionalInt(10, 86_400),
  // A sub-folder of the gitignored .mock-store, e.g. for e2e runs whose demo edits must not reach
  // other test servers (D-261). Empty = .mock-store itself.
  MOCK_STORE_DIR: z.preprocess(
    blankToUndefined,
    z
      .string()
      .regex(/^\.mock-store(\/[a-z0-9-]+)?$/)
      .optional(),
  ),
};

// Site-wide sign-in code caps, SMS and email apart (D-090, D-237, D-241): required in
// production, unset elsewhere = no global cap.
export const otpBudgetEnvFields = {
  OTP_DAILY_BUDGET: optionalInt(1, 1_000_000),
  OTP_GLOBAL_PER_HOUR: optionalInt(1, 100_000),
  OTP_EMAIL_DAILY_BUDGET: optionalInt(1, 1_000_000),
  OTP_EMAIL_GLOBAL_PER_HOUR: optionalInt(1, 100_000),
};

// Rate limiting (D-047, D-056): both set = Upstash; both empty = the server's memory on the live VPS
// (D-305), no limits locally.
export const rateLimitEnvFields = {
  UPSTASH_REDIS_REST_URL: z.preprocess(blankToUndefined, z.url().optional()),
  UPSTASH_REDIS_REST_TOKEN: optionalString,
};

// Google / Facebook sign-in on or off (D-243): ids and secrets live on the backend. Unset = off,
// mocks included (postponed, D-245). VERCEL_URL / VERCEL_BRANCH_URL are set by Vercel itself: the
// deployment's own hosts, allowed for the OAuth redirect address (D-246).
export const oauthEnvFields = {
  OAUTH_GOOGLE_ENABLED: z.enum(["true", "false"]).optional(),
  OAUTH_FACEBOOK_ENABLED: z.enum(["true", "false"]).optional(),
  VERCEL_URL: z.preprocess(blankToUndefined, z.string().optional()),
  VERCEL_BRANCH_URL: z.preprocess(blankToUndefined, z.string().optional()),
};

// Switches for opening and closing the shop without a code change (plan 22 §4.11). Empty = true.
export const shopSwitchEnvFields = {
  ORDERS_OPEN: z.enum(["true", "false"]).optional(),
  SEARCH_INDEXING: z.enum(["true", "false"]).optional(),
  CUSTOMER_SIGN_IN: z.enum(["true", "false"]).optional(), // Empty = false (D-293).
};

// Product photo hosts of the real backend (L1, D-264): where photos are shown from (next/image)
// and where the admin sends them (admin CSP). Empty with the mock (photos stay on our origin).
const httpsOrigin = z.preprocess(
  blankToUndefined,
  z
    .string()
    .regex(/^https:\/\/[a-z0-9.-]+(:\d+)?$/)
    .optional(),
);

export const mediaEnvFields = {
  MEDIA_PUBLIC_ORIGIN: httpsOrigin,
  MEDIA_UPLOAD_ORIGIN: httpsOrigin,
};
