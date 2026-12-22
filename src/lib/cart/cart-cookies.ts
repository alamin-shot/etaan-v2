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

// A new cart gets a random id.
export const newCartSession = () => crypto.randomUUID();

const today = () => String(Math.floor(Date.now() / 86_400_000));

// Both cookies live 30 days, renewed by the first change of each day (the flag holds that day). Not by
// every change: a new cookie makes Next.js send the whole page again with the answer (D-297).
export function setCartCookies(
  request: NextRequest,
  response: NextResponse,
  session: string,
) {
  const day = today();
  const renewed = request.cookies.get(CART_COOKIE.has)?.value === day;
  if (renewed && readCartSession(request) === session) return response;
  response.cookies.set(
    CART_COOKIE.session,
    session,
    CART_COOKIE_OPTIONS.session,
  );
  response.cookies.set(CART_COOKIE.has, day, CART_COOKIE_OPTIONS.has);
  return response;
}
