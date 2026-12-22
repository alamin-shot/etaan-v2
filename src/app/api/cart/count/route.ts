import type { NextRequest } from "next/server";

import { cartCountRead } from "@/lib/api-handlers/cart/cart-reads";

// GET /api/cart/count (L5, D-280): the header's bag count.
export async function GET(request: NextRequest) {
  return cartCountRead(request);
}
