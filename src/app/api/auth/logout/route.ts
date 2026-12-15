import type { NextRequest } from "next/server";

import { logout } from "@/lib/api-handlers/auth/logout";

// Dedicated auth handler (§11.2): sets or clears the httpOnly auth cookies itself.
export async function POST(request: NextRequest) {
  return logout(request);
}
