import type { NextRequest } from "next/server";

import { me } from "@/lib/api-handlers/auth/me";

// The signed-in user, read from the auth cookies; never cached (no-store).
export async function GET(request: NextRequest) {
  return me(request);
}
