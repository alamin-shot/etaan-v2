import "server-only";

import type { NextRequest, NextResponse } from "next/server";

import { CART_COOKIE_OPTIONS } from "@/config/cart/cookies";
import { CART_COOKIE } from "@/constants/cart/cart";

const SESSION = /^[0-9a-f-]{36}$/;

// A cart id as we make them, or null for anything else.
export const parseCartSession = (value: string | undefined) =>
  value && SESSION.test(value) ? value : null;

// The cart's id from its httpOnly cookie, or null (L5, D-280).
export const readCartSession = (request: NextRequest) =>
  parseCartSession(request.cookies.get(CART_COOKIE.session)?.value);

// A new cart gets a random id; every change renews both cookies for 30 days.
export const newCartSession = () => crypto.randomUUID();

export function setCartCookies(response: NextResponse, session: string) {
  response.cookies.set(
    CART_COOKIE.session,
    session,
    CART_COOKIE_OPTIONS.session,
  );
  response.cookies.set(CART_COOKIE.has, "1", CART_COOKIE_OPTIONS.has);
  return response;
}
