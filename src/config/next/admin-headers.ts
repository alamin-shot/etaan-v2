// Extra headers for the admin host only (D-147). Full admin CSP lands in milestone 7 (A1).
export const adminHeaders = [
  { key: "X-Robots-Tag", value: "noindex, nofollow" },
  {
    key: "Content-Security-Policy",
    value: "frame-ancestors 'none'; base-uri 'self'; form-action 'self'",
  },
  { key: "Cache-Control", value: "no-store" },
];
