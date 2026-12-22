import type { NextRequest } from "next/server";

import { staffPageSeo } from "@/lib/api-handlers/admin/staff-page-seo";

// Staff BFF handlers (L4): check and forward; see the imported function.
export async function GET(
  request: NextRequest,
  { params }: RouteContext<"/admin/api/seo/pages/[type]/[id]">,
) {
  const { type, id } = await params;
  return staffPageSeo(request, type, id);
}

export async function PUT(
  request: NextRequest,
  { params }: RouteContext<"/admin/api/seo/pages/[type]/[id]">,
) {
  const { type, id } = await params;
  return staffPageSeo(request, type, id);
}
