import type { NextRequest } from "next/server";

import { staffProductStock } from "@/lib/api-handlers/admin/staff-product-stock";

// Staff BFF handler (L2): checks and forwards; see the imported function.
export async function PATCH(
  request: NextRequest,
  { params }: RouteContext<"/api/admin/products/[id]/stock">,
) {
  return staffProductStock(request, (await params).id);
}
