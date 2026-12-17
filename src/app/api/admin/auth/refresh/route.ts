import type { NextRequest } from "next/server";

import { staffRefresh } from "@/lib/api-handlers/admin/staff-refresh";
import { staffRefreshRedirect } from "@/lib/api-handlers/admin/staff-refresh-redirect";

// POST: the client's silent refresh. GET: proxy.ts sends a page here to renew first (D-234).
export async function POST(request: NextRequest) {
  return staffRefresh(request);
}

export async function GET(request: NextRequest) {
  return staffRefreshRedirect(request);
}
