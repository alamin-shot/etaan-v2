import type { NextRequest } from "next/server";

import { orderTrack } from "@/lib/api-handlers/orders/order-track";

// POST /api/orders/track (L9).
export async function POST(request: NextRequest) {
  return orderTrack(request);
}
