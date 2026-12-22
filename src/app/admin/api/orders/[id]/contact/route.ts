import type { NextRequest } from "next/server";

import { staffOrderContact } from "@/lib/api-handlers/admin/staff-orders";

// Staff BFF handler (L11): checks and forwards; see the imported function.
export async function PATCH(
  request: NextRequest,
  { params }: RouteContext<"/admin/api/orders/[id]/contact">,
) {
  return staffOrderContact(request, (await params).id);
}
