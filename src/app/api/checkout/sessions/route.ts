import type { NextRequest } from "next/server";

import { startCheckout } from "@/lib/api-handlers/checkout/start-checkout";

// POST /api/checkout/sessions (L7): starts, or continues, the checkout of this bag.
export async function POST(request: NextRequest) {
  return startCheckout(request);
}
