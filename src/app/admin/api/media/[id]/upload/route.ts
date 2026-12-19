import type { NextRequest } from "next/server";

import { staffMediaUpload } from "@/lib/api-handlers/admin/staff-media-upload";

// Staff photo upload, step 2 with the mock backend (L1): see staffMediaUpload.
export async function PUT(
  request: NextRequest,
  { params }: RouteContext<"/admin/api/media/[id]/upload">,
) {
  return staffMediaUpload(request, (await params).id);
}
