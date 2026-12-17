import type { NextRequest } from "next/server";

import { staffOverview } from "@/lib/api-handlers/admin/staff-reads";

// Staff BFF handler (plan 16): checks and forwards; see the imported function.
export async function GET(request: NextRequest) {
  return staffOverview(request);
}
