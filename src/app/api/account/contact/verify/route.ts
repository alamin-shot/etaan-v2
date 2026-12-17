import type { NextRequest } from "next/server";

import { contactVerify } from "@/lib/api-handlers/account/contact-verify";

// Dedicated handler: per phone/email limit before the backend (D-246).
export async function POST(request: NextRequest) {
  return contactVerify(request);
}
