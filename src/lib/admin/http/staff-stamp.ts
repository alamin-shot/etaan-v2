import { ADMIN_COOKIE } from "@/constants/admin/cookie-names";

// The readable staff expiry stamp (access-token end, epoch ms). Null when signed out. The cookie
// is Path=/admin, so only admin pages can see it.
export function readStaffStamp(): number | null {
  if (typeof document === "undefined") return null;
  for (const part of document.cookie.split("; ")) {
    const [name, value] = part.split("=");
    if (name === ADMIN_COOKIE.expiry && value) {
      const stamp = Number(value);
      return Number.isFinite(stamp) ? stamp : null;
    }
  }
  return null;
}
