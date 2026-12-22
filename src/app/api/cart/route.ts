import type { NextRequest } from "next/server";

import { cartRead } from "@/lib/api-handlers/cart/cart-reads";

// GET /api/cart (L5): the visitor's cart, never cached.
export async function GET(request: NextRequest) {
  return cartRead(request);
}
