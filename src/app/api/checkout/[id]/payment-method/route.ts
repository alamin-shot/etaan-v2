import type { NextRequest } from "next/server";

import { checkoutStep } from "@/lib/api-handlers/checkout/checkout-step";
import { paymentMethodSchema } from "@/validations/api/checkout/checkout-schemas";

// PUT /api/checkout/{id}/payment-method (L8).
export async function PUT(
  request: NextRequest,
  { params }: RouteContext<"/api/checkout/[id]/payment-method">,
) {
  const { id } = await params;
  return checkoutStep(request, {
    id,
    method: "PUT",
    action: "payment-method",
    body: paymentMethodSchema,
  });
}
