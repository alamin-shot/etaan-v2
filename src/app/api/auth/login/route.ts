import type { NextRequest } from "next/server";

import { login } from "@/lib/api-handlers/auth/login";

// Dedicated auth handler (§11.2): sets or clears the httpOnly auth cookies itself.
export async function POST(request: NextRequest) {
  return login(request);
}
