import type { NextRequest } from "next/server";

import { staffMe } from "@/lib/api-handlers/admin/staff-reads";

// Staff BFF handler (plan 16): checks and forwards; see the imported function.
export async function GET(request: NextRequest) {
  return staffMe(request);
}
