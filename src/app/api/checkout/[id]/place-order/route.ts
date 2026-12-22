import type { NextRequest } from "next/server";

import { placeOrder } from "@/lib/api-handlers/checkout/place-order";

// POST /api/checkout/{id}/place-order (L8), with an Idempotency-Key.
export async function POST(
  request: NextRequest,
  { params }: RouteContext<"/api/checkout/[id]/place-order">,
) {
  return placeOrder(request, (await params).id);
}
