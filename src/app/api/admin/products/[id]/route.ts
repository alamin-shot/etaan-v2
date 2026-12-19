import type { NextRequest } from "next/server";

import {
  staffProduct,
  staffProductDelete,
  staffProductUpdate,
} from "@/lib/api-handlers/admin/staff-product-editor";

// Staff BFF handlers (plan 17): check and forward; see the imported functions.
export async function GET(
  request: NextRequest,
  { params }: RouteContext<"/api/admin/products/[id]">,
) {
  return staffProduct(request, (await params).id);
}

export async function PATCH(
  request: NextRequest,
  { params }: RouteContext<"/api/admin/products/[id]">,
) {
  return staffProductUpdate(request, (await params).id);
}

export async function DELETE(
  request: NextRequest,
  { params }: RouteContext<"/api/admin/products/[id]">,
) {
  return staffProductDelete(request, (await params).id);
}
