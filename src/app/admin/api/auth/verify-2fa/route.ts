import type { NextRequest } from "next/server";

import { staffVerify } from "@/lib/api-handlers/admin/staff-verify";

// Staff BFF handler (plan 16): checks and forwards; see the imported function.
export async function POST(request: NextRequest) {
  return staffVerify(request);
}
