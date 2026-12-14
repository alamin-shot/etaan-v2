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
};

// Rate limiting (D-047, D-056): both set = Upstash; both empty = no-op limiter (local only).
export const rateLimitEnvFields = {
  UPSTASH_REDIS_REST_URL: z.preprocess(blankToUndefined, z.url().optional()),
  UPSTASH_REDIS_REST_TOKEN: optionalString,
};
