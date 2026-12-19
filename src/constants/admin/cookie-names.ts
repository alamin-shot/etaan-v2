// Staff cookies (Part 7 §6, D-269). `__Secure-` = the browser accepts them only with Secure; all
// are Path=/admin with no Domain, so they reach only the admin pages and the staff API on this
// host, never the shop. Same names everywhere, localhost included (Chrome and Firefox treat
// http://localhost as secure).
export const ADMIN_COOKIE = {
  access: "__Secure-adm_at",
  refresh: "__Secure-adm_rt",
  expiry: "__Secure-adm_sx",
  challenge: "__Secure-adm_2fa",
} as const;

export const ADMIN_COOKIE_PATH = "/admin";
