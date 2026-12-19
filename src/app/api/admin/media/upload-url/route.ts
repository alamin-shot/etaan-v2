import type { NextRequest } from "next/server";

import { staffUploadTarget } from "@/lib/api-handlers/admin/staff-media";

// Staff photo upload, step 1 (L1, D-168): see staffUploadTarget.
export async function POST(request: NextRequest) {
  return staffUploadTarget(request);
}
