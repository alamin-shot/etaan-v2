import "server-only";

import { contactSend } from "@/lib/api-handlers/account/contact-send";
import { contactVerify } from "@/lib/api-handlers/account/contact-verify";
import { profileUpdate } from "@/lib/api-handlers/account/profile-update";
import { logout } from "@/lib/api-handlers/auth/logout";
import { me } from "@/lib/api-handlers/auth/me";
import { otpSend } from "@/lib/api-handlers/auth/otp-send";
import { otpVerify } from "@/lib/api-handlers/auth/otp-verify";
import { refresh } from "@/lib/api-handlers/auth/refresh";
import { newsletterSubscribe } from "@/lib/api-handlers/newsletter-subscribe";
import { orderClaim } from "@/lib/api-handlers/orders/order-claim";
import { orderTrack } from "@/lib/api-handlers/orders/order-track";
import { forwardPublicRead } from "@/lib/api-proxy/forward-public-read";
import { CART_ROUTES } from "@/lib/server-functions/routes/cart-routes";
import { CHECKOUT_ROUTES } from "@/lib/server-functions/routes/checkout-routes";
import type { ServerRoute } from "@/types/server-functions/server-call";

// Everything the shop's pages may ask our server (D-297). The last row forwards the allow-listed
// public reads only (search, listings, price and stock, server time); anything else is 404.
export const SHOP_ROUTES: readonly ServerRoute[] = [
  { method: "GET", pattern: "/auth/me", handler: me },
  { method: "POST", pattern: "/auth/refresh", handler: refresh },
  { method: "POST", pattern: "/auth/logout", handler: logout },
  { method: "POST", pattern: "/auth/otp/send", handler: otpSend },
  { method: "POST", pattern: "/auth/otp/verify", handler: otpVerify },
  { method: "PATCH", pattern: "/account/profile", handler: profileUpdate },
  { method: "POST", pattern: "/account/contact/send", handler: contactSend },
  {
    method: "POST",
    pattern: "/account/contact/verify",
    handler: contactVerify,
  },
  ...CART_ROUTES,
  ...CHECKOUT_ROUTES,
  { method: "POST", pattern: "/orders/claim", handler: orderClaim },
  { method: "POST", pattern: "/orders/track", handler: orderTrack },
  {
    method: "POST",
    pattern: "/newsletter/subscribe",
    handler: newsletterSubscribe,
  },
  {
    method: "GET",
    pattern: "/*path",
    handler: (request, { path = "" }) =>
      forwardPublicRead(request, path.split("/")),
  },
];
