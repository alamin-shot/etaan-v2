import { AUTH_COOKIE } from "@/constants/auth/cookie-names";

// The `sx` cookie: access-token expiry in epoch ms, or null when there is no session (D-227 Q1).
// It holds nothing secret; the tokens themselves are httpOnly and unreadable here.
export function readSessionStamp(): number | null {
  if (typeof document === "undefined") return null;
  for (const part of document.cookie.split(";")) {
    const [name, value] = part.trim().split("=");
    if (name !== AUTH_COOKIE.expiry || !value) continue;
    const stamp = Number(value);
    return Number.isFinite(stamp) && stamp > 0 ? stamp : null;
  }
  return null;
}
