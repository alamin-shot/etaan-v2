import type { NextRequest } from "next/server";

import { contactSend } from "@/lib/api-handlers/account/contact-send";

// Dedicated handler: limits and site-wide caps before the backend (D-246).
export async function POST(request: NextRequest) {
  return contactSend(request);
}
