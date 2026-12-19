import { adminContentSecurityPolicy } from "./admin-csp";
import { securityHeaders } from "./security-headers";

// Headers for the admin host only (D-147): the shop's headers with the admin CSP in place of the
// shop's, never indexed, never cached.
export const adminHeaders = (uploadOrigin?: string) => [
  ...securityHeaders.filter(({ key }) => key !== "Content-Security-Policy"),
  {
    key: "Content-Security-Policy",
    value: adminContentSecurityPolicy(uploadOrigin),
  },
  { key: "X-Robots-Tag", value: "noindex, nofollow" },
  { key: "Cache-Control", value: "no-store" },
];
