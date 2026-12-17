import "server-only";

import type { NextRequest } from "next/server";

import { RATE_LIMITS } from "@/constants/security/rate-limits";
import { forwardAuthAction } from "@/lib/api-handlers/auth/forward-auth-action";
import { byIp } from "@/lib/api-handlers/auth/limit-keys";
import { registerRequestSchema } from "@/validations/api/auth/login-schemas";
import {
  forgotPasswordRequestSchema,
  resendVerificationRequestSchema,
  resetPasswordRequestSchema,
  verifyEmailRequestSchema,
} from "@/validations/api/auth/password-schemas";

// POST /api/auth/register (D-237): same 204 for new and existing accounts; no sign-in.
export const register = (request: NextRequest) =>
  forwardAuthAction(request, {
    schema: registerRequestSchema,
    path: "/auth/register",
    botLevel: "basic",
    limits: [{ rule: RATE_LIMITS.register, key: byIp }],
    password: (body) => body.password,
  });

// POST /api/auth/password/forgot: always 204 (no enumeration).
export const forgotPassword = (request: NextRequest) =>
  forwardAuthAction(request, {
    schema: forgotPasswordRequestSchema,
    path: "/auth/password/forgot",
    botLevel: "basic",
    limits: [{ rule: RATE_LIMITS.emailLink, key: byIp }],
  });

// POST /api/auth/password/reset: the backend ends every session of the account.
export const resetPassword = (request: NextRequest) =>
  forwardAuthAction(request, {
    schema: resetPasswordRequestSchema,
    path: "/auth/password/reset",
    limits: [{ rule: RATE_LIMITS.linkUse, key: byIp }],
    password: (body) => body.password,
  });

// POST /api/auth/email/verify.
export const verifyEmail = (request: NextRequest) =>
  forwardAuthAction(request, {
    schema: verifyEmailRequestSchema,
    path: "/auth/email/verify",
    limits: [{ rule: RATE_LIMITS.linkUse, key: byIp }],
  });

// POST /api/auth/email/resend { email }: always 204 (D-237).
export const resendVerification = (request: NextRequest) =>
  forwardAuthAction(request, {
    schema: resendVerificationRequestSchema,
    path: "/auth/email/resend",
    botLevel: "basic",
    limits: [{ rule: RATE_LIMITS.emailLink, key: byIp }],
  });
