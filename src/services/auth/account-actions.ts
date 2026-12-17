import { z } from "zod";

import { clientRequest } from "@/lib/http/client-request";
import type {
  ForgotPasswordRequest,
  RegisterRequest,
  ResendVerificationRequest,
  ResetPasswordRequest,
  VerifyEmailRequest,
} from "@/types/api/auth";

// Browser auth actions that answer 204 (register, password, email). Never retried automatically.
const post = (url: `/auth/${string}`, data: unknown) =>
  clientRequest({ method: "POST", url, data }, z.undefined());

export const registerAccount = (body: RegisterRequest) =>
  post("/auth/register", body);

export const requestPasswordReset = (body: ForgotPasswordRequest) =>
  post("/auth/password/forgot", body);

export const resetPassword = (body: ResetPasswordRequest) =>
  post("/auth/password/reset", body);

export const confirmEmail = (body: VerifyEmailRequest) =>
  post("/auth/email/verify", body);

export const resendVerification = (body: ResendVerificationRequest) =>
  post("/auth/email/resend", body);
