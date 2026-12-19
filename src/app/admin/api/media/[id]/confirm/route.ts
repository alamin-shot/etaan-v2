import type { NextRequest } from "next/server";

import { staffConfirmUpload } from "@/lib/api-handlers/admin/staff-media";

// Staff photo upload, step 3 (L1): see staffConfirmUpload.
export async function POST(
  request: NextRequest,
  { params }: RouteContext<"/admin/api/media/[id]/confirm">,
) {
  return staffConfirmUpload(request, (await params).id);
}
