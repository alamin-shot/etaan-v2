import type { NextRequest } from "next/server";

import { newsletterSubscribe } from "@/lib/api-handlers/newsletter-subscribe";

// Dedicated handler (not the catch-all): rate limits and server-side validation (D-145, §7.4).
export async function POST(request: NextRequest) {
  return newsletterSubscribe(request);
}
