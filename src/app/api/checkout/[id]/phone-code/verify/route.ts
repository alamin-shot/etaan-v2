import type { NextRequest } from "next/server";

import { checkoutStep } from "@/lib/api-handlers/checkout/checkout-step";
import { phoneCodeSchema } from "@/validations/api/checkout/checkout-schemas";

// POST /api/checkout/{id}/phone-code/verify (L8). 5 wrong tries end a code (D-090).
export async function POST(
  request: NextRequest,
  { params }: RouteContext<"/api/checkout/[id]/phone-code/verify">,
) {
  const { id } = await params;
  return checkoutStep(request, {
    id,
    method: "POST",
    action: "phone-code/verify",
    body: phoneCodeSchema,
  });
}
