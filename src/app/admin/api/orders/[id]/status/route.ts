import type { NextRequest } from "next/server";

import { staffOrderMove } from "@/lib/api-handlers/admin/staff-orders";

// Staff BFF handler (L11): checks and forwards; see the imported function.
export async function POST(
  request: NextRequest,
  { params }: RouteContext<"/admin/api/orders/[id]/status">,
) {
  return staffOrderMove(request, (await params).id);
}
