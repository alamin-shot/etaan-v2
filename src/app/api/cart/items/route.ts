import type { NextRequest } from "next/server";

import { cartWrite } from "@/lib/api-handlers/cart/cart-write";
import { cartAddSchema } from "@/validations/api/cart/cart-schemas";

// POST /api/cart/items { skuId, qty } (L5): add a size to the bag.
export async function POST(request: NextRequest) {
  return cartWrite(request, "POST", "/cart/items", cartAddSchema);
}
