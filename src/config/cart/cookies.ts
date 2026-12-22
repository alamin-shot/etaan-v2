import { publicEnv } from "@/config/env-public";
import { CART_COOKIE } from "@/constants/cart/cart";

const secure = publicEnv.NEXT_PUBLIC_SITE_URL.startsWith("https:");
const base = {
  secure,
  sameSite: "lax",
  path: "/",
  maxAge: CART_COOKIE.maxAgeSeconds,
} as const;

// Cart cookies (L5, D-280): the id is httpOnly; the flag is readable so the header can skip the
// count request for visitors without a cart. Both renew once a day (setCartCookies).
export const CART_COOKIE_OPTIONS = {
  session: { ...base, httpOnly: true },
  has: { ...base, httpOnly: false },
} as const;
