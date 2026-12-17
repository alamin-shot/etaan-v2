import type { NextRequest } from "next/server";

import { refresh } from "@/lib/api-handlers/auth/refresh";
import { refreshRedirect } from "@/lib/api-handlers/auth/refresh-redirect";

// Dedicated auth handler (§11.2): sets or clears the httpOnly auth cookies itself. POST = the
// browser's silent refresh (§12); GET = refresh before a protected page renders (D-234).
export async function POST(request: NextRequest) {
  return refresh(request);
}

export async function GET(request: NextRequest) {
  return refreshRedirect(request);
}
