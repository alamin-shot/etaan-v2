import type { NextRequest } from "next/server";

import { clientIp } from "@/lib/rate-limit/client-ip";

// Staff IP allowlist (D-159, D-171): comma-separated exact IPs from a deploy-only env variable;
// empty or unset = off. Anyone else gets a plain 404 on the admin host.
export function isAdminIpAllowed(
  request: NextRequest,
  list: string | undefined,
) {
  const allowed = (list ?? "")
    .split(",")
    .map((ip) => ip.trim())
    .filter(Boolean);
  return allowed.length === 0 || allowed.includes(clientIp(request.headers));
}
