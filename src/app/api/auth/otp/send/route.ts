import type { NextRequest } from "next/server";

import { otpSend } from "@/lib/api-handlers/auth/otp-send";

// Dedicated auth handler (§11.2): checks, limits and forwards; see the imported function.
export async function POST(request: NextRequest) {
  return otpSend(request);
}
