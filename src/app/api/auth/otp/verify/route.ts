import type { NextRequest } from "next/server";

import { otpVerify } from "@/lib/api-handlers/auth/otp-verify";

// Dedicated auth handler (§11.2): checks, limits and forwards; see the imported function.
export async function POST(request: NextRequest) {
  return otpVerify(request);
}
