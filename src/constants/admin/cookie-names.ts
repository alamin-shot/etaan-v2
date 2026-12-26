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

// Which overview cards this browser shows, in order; no personal data, the page's script writes it.
export const OVERVIEW_CARDS_COOKIE = "adm_cards";
// Rows per page and hidden columns of each list in this browser (plan 26); no personal data.
export const ADMIN_START_COOKIE = "adm_start"; // "off": the first steps are hidden
export const ADMIN_LISTS_COOKIE = "adm_lists";
