// Staff cookies (Part 7 §6, D-147). Production always uses the `__Host-` prefix (Secure, host-only,
// Path=/); plain names only in local development, switched by ADMIN_DEV_COOKIES (D-250).
export const ADMIN_COOKIE_BASE = {
  access: "adm_at",
  refresh: "adm_rt",
  expiry: "adm_sx",
  challenge: "adm_2fa",
} as const;

export const HOST_COOKIE_PREFIX = "__Host-";
