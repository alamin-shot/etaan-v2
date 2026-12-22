import type { NextRequest } from "next/server";

import { checkoutStatus } from "@/lib/api-handlers/checkout/checkout-status";

// GET /api/checkout/{id} (L8): which screen is next, and the order once it exists.
export async function GET(
  request: NextRequest,
  { params }: RouteContext<"/api/checkout/[id]">,
) {
  return checkoutStatus(request, (await params).id);
}
