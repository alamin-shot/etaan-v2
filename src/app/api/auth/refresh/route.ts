import type { NextRequest } from "next/server";

import { refresh } from "@/lib/api-handlers/auth/refresh";

// Dedicated auth handler (§11.2): sets or clears the httpOnly auth cookies itself.
export async function POST(request: NextRequest) {
  return refresh(request);
}
