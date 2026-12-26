import { z } from "zod";

// Relative on purpose: next.config.ts loads this file without the @/ alias.
import {
  mockEnvFields,
  oauthEnvFields,
  otpBudgetEnvFields,
  rateLimitEnvFields,
} from "./env-fields";
import { checkEnvRules } from "./env-rules";
import { mediaEnvFields, shopSwitchEnvFields } from "./env-switch-fields";

const booleanFlag = z.enum(["true", "false"]);

// Host names may include a port (e.g. "localhost:3000").
const host = z.string().min(1);

// Field shapes; the rules between them live in env-rules.ts.
export const serverEnvObject = z.object({
  MOCK_BACKEND: booleanFlag,
  BACKEND_API_URL: z.url().optional(),
  STOREFRONT_API_KEY: z.string().min(32).optional(),
  SHOP_HOST: host,
  MOCK_TOTP_CODE: z
    .string()
    .regex(/^\d{6}$/)
    .optional(),
  ADMIN_IP_ALLOWLIST: z.string().optional(),
  // "production" on the live site outside Vercel (own server, D-301).
  APP_ENV: z.enum(["production"]).optional(),
  VERCEL_ENV: z.enum(["production", "preview", "development"]).optional(),
  ...mockEnvFields,
  ...rateLimitEnvFields,
  ...otpBudgetEnvFields,
  ...oauthEnvFields,
  ...mediaEnvFields,
  ...shopSwitchEnvFields,
});

// An empty value (`NAME=` in an env file, or empty in a host's settings) counts as not set, for
// every variable: copying .env.example as it is must never break the build.
const withoutEmpty = (source: unknown) =>
  typeof source === "object" && source !== null
    ? Object.fromEntries(
        Object.entries(source).filter(([, value]) => value !== ""),
      )
    : source;

export const serverEnvSchema = z
  .preprocess(withoutEmpty, serverEnvObject)
  .superRefine(checkEnvRules);

export function parseServerEnv(source: NodeJS.ProcessEnv) {
  const result = serverEnvSchema.safeParse(source);
  if (!result.success) {
    const details = result.error.issues
      .map((i) => `${i.path.join(".")}: ${i.message}`)
      .join("; ");
    throw new Error(`Invalid server environment variables: ${details}`);
  }
  return result.data;
}
