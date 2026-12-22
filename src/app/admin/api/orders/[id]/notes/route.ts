import type { NextRequest } from "next/server";

import { staffOrderNote } from "@/lib/api-handlers/admin/staff-orders";

// Staff BFF handler (L11): checks and forwards; see the imported function.
export async function POST(
  request: NextRequest,
  { params }: RouteContext<"/admin/api/orders/[id]/notes">,
) {
  return staffOrderNote(request, (await params).id);
}
