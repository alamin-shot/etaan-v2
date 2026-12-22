import type { NextRequest } from "next/server";

import { phoneCodeSend } from "@/lib/api-handlers/checkout/phone-code-send";

// POST /api/checkout/{id}/phone-code (L8): SMS code for cash on delivery.
export async function POST(
  request: NextRequest,
  { params }: RouteContext<"/api/checkout/[id]/phone-code">,
) {
  return phoneCodeSend(request, (await params).id);
}
