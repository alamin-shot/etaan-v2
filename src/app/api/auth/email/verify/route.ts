import type { NextRequest } from "next/server";

import { verifyEmail } from "@/lib/api-handlers/auth/email-actions";

// Dedicated auth handler (§11.2): checks, limits and forwards; see the imported function.
export async function POST(request: NextRequest) {
  return verifyEmail(request);
}
