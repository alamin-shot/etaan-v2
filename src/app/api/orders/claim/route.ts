import type { NextRequest } from "next/server";

import { orderClaim } from "@/lib/api-handlers/orders/order-claim";

// POST /api/orders/claim (L9).
export async function POST(request: NextRequest) {
  return orderClaim(request);
}
