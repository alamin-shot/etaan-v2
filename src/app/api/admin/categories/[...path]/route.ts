import type { NextRequest } from "next/server";

import {
  staffCategory,
  staffCategoryDelete,
  staffCategoryUpdate,
} from "@/lib/api-handlers/admin/staff-categories";

// Staff BFF handlers (L3): check and forward; see the imported functions. The path is joined
// ("men/shirts") and checked there.
export async function GET(
  request: NextRequest,
  { params }: RouteContext<"/api/admin/categories/[...path]">,
) {
  return staffCategory(request, (await params).path.join("/"));
}

export async function PATCH(
  request: NextRequest,
  { params }: RouteContext<"/api/admin/categories/[...path]">,
) {
  return staffCategoryUpdate(request, (await params).path.join("/"));
}

export async function DELETE(
  request: NextRequest,
  { params }: RouteContext<"/api/admin/categories/[...path]">,
) {
  return staffCategoryDelete(request, (await params).path.join("/"));
}
