import type { NextRequest } from "next/server";

import { staffProductDuplicate } from "@/lib/api-handlers/admin/staff-product-create";

// Staff BFF handler (plan 17): checks and forwards; see the imported function.
export async function POST(
  request: NextRequest,
  { params }: RouteContext<"/api/admin/products/[id]/duplicate">,
) {
  return staffProductDuplicate(request, (await params).id);
}
