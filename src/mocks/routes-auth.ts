import {
  sendContactCode,
  verifyContactCode,
} from "@/mocks/handlers/account/contact";
import { updateProfile } from "@/mocks/handlers/account/profile";
import { callbackOauth, startOauth } from "@/mocks/handlers/auth/oauth";
import { sendOtp, verifyOtp } from "@/mocks/handlers/auth/otp";
import { logoutSession } from "@/mocks/handlers/auth/logout";
import { getMe } from "@/mocks/handlers/auth/me";
import { refreshSession } from "@/mocks/handlers/auth/refresh";
import { getMailbox } from "@/mocks/handlers/demo/get-mailbox";
import { getOauthChoices } from "@/mocks/handlers/demo/get-oauth-choices";
import type { MockRoute } from "@/types/mocks/handler";

// Sign-in, account and demo-only routes (mocks only).
export const AUTH_ROUTES: MockRoute[] = [
  { method: "POST", pattern: "/auth/refresh", handler: refreshSession },
  { method: "POST", pattern: "/auth/logout", handler: logoutSession },
  { method: "GET", pattern: "/auth/me", handler: getMe },
  { method: "POST", pattern: "/auth/otp/send", handler: sendOtp },
  { method: "POST", pattern: "/auth/otp/verify", handler: verifyOtp },
  {
    method: "POST",
    pattern: "/auth/oauth/:provider/start",
    handler: startOauth,
  },
  {
    method: "POST",
    pattern: "/auth/oauth/:provider/callback",
    handler: callbackOauth,
  },
  { method: "PATCH", pattern: "/account/profile", handler: updateProfile },
  {
    method: "POST",
    pattern: "/account/contact/send",
    handler: sendContactCode,
  },
  {
    method: "POST",
    pattern: "/account/contact/verify",
    handler: verifyContactCode,
  },
  { method: "GET", pattern: "/demo/mailbox", handler: getMailbox },
  { method: "GET", pattern: "/demo/oauth/:provider", handler: getOauthChoices },
];
