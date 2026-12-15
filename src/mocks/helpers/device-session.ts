import { randomUUID } from "node:crypto";

// The guest/device session (`cart_sid`, D-082, M5-Q4) is created by the backend on the first cart,
// wishlist or checkout write; the mock does the same. We never create it in our own code.
export const DEVICE_SESSION_COOKIE = "cart_sid";

const ID = /^[0-9a-f-]{36}$/;

// The device session id from a `Cookie` request header, if present and well-formed.
export function readDeviceSession(cookieHeader: string | undefined) {
  if (!cookieHeader) return null;
  for (const part of cookieHeader.split(";")) {
    const [name, ...rest] = part.trim().split("=");
    if (name === DEVICE_SESSION_COOKIE) {
      const value = rest.join("=");
      return ID.test(value) ? value : null;
    }
  }
  return null;
}

// Existing id, or a new one the response must set (the cookie step comes with the handlers).
export function ensureDeviceSession(cookieHeader: string | undefined) {
  const existing = readDeviceSession(cookieHeader);
  return existing
    ? { id: existing, created: false }
    : { id: randomUUID(), created: true };
}
