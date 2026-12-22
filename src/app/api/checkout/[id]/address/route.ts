import type { NextRequest } from "next/server";

import { checkoutStep } from "@/lib/api-handlers/checkout/checkout-step";
import { addressSchema } from "@/validations/api/checkout/address-schema";

// PUT /api/checkout/{id}/address (L7).
export async function PUT(
  request: NextRequest,
  { params }: RouteContext<"/api/checkout/[id]/address">,
) {
  const { id } = await params;
  return checkoutStep(request, {
    id,
    method: "PUT",
    action: "address",
    body: addressSchema,
  });
}
