import type { NextRequest } from "next/server";

import { cartWrite } from "@/lib/api-handlers/cart/cart-write";

// POST /api/cart/merge (L6, D-076): after sign-in, the device's bag joins the customer's.
export async function POST(request: NextRequest) {
  return cartWrite(request, "POST", "/cart/merge");
}
