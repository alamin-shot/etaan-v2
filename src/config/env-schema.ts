import { z } from "zod";

// Relative on purpose: next.config.ts loads this file without the @/ alias.
import { mockEnvFields, rateLimitEnvFields } from "./env-fields";

const booleanFlag = z.enum(["true", "false"]);

// Host names may include a port (e.g. "admin.localhost:3000").
const host = z.string().min(1);

export const serverEnvSchema = z
  .object({
    MOCK_BACKEND: booleanFlag,
    BACKEND_API_URL: z.url().optional(),
    SHOP_HOST: host,
    ADMIN_HOST: host,
    REVALIDATE_SECRET: z.string().min(32).optional(),
    MOCK_TOTP_CODE: z
      .string()
      .regex(/^\d{6}$/)
      .optional(),
    ADMIN_IP_ALLOWLIST: z.string().optional(),
    VERCEL_ENV: z.enum(["production", "preview", "development"]).optional(),
    ...mockEnvFields,
    ...rateLimitEnvFields,
  })
  .superRefine((env, ctx) => {
    if (env.VERCEL_ENV === "production" && env.MOCK_BACKEND === "true") {
      ctx.addIssue({
        code: "custom",
        path: ["MOCK_BACKEND"],
        message: "must be false in production",
      });
    }
    if (env.MOCK_BACKEND === "false" && !env.BACKEND_API_URL) {
      ctx.addIssue({
        code: "custom",
        path: ["BACKEND_API_URL"],
        message: "required when MOCK_BACKEND=false",
      });
    }
    if ((env.MOCK_LATENCY_MIN_MS ?? 0) > (env.MOCK_LATENCY_MAX_MS ?? 0)) {
      ctx.addIssue({
        code: "custom",
        path: ["MOCK_LATENCY_MIN_MS"],
        message: "must not exceed MOCK_LATENCY_MAX_MS",
      });
    }
    const upstashSet = [
      env.UPSTASH_REDIS_REST_URL,
      env.UPSTASH_REDIS_REST_TOKEN,
    ].filter(Boolean);
    if (
      upstashSet.length === 1 ||
      (env.VERCEL_ENV === "production" && upstashSet.length < 2)
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["UPSTASH_REDIS_REST_URL"],
        message: "set both Upstash variables (required in production, D-056)",
      });
    }
    if (env.VERCEL_ENV === "production" && env.MOCK_TOTP_CODE) {
      ctx.addIssue({
        code: "custom",
        path: ["MOCK_TOTP_CODE"],
        message: "not allowed in production",
      });
    }
  });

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
