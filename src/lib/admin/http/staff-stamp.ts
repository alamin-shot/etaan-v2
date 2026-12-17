import {
  ADMIN_COOKIE_BASE,
  HOST_COOKIE_PREFIX,
} from "@/constants/admin/cookie-names";

// The readable staff expiry stamp (access-token end, epoch ms), under either cookie name
// (`__Host-` in production, plain only in local development, D-250). Null when signed out.
export function readStaffStamp(): number | null {
  if (typeof document === "undefined") return null;
  const names = [
    `${HOST_COOKIE_PREFIX}${ADMIN_COOKIE_BASE.expiry}`,
    ADMIN_COOKIE_BASE.expiry,
  ];
  for (const part of document.cookie.split("; ")) {
    const [name, value] = part.split("=");
    if (name && names.includes(name) && value) {
      const stamp = Number(value);
      return Number.isFinite(stamp) ? stamp : null;
    }
  }
  return null;
}
