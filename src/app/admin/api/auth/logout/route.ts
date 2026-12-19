import type { NextRequest } from "next/server";

import { staffLogout } from "@/lib/api-handlers/admin/staff-logout";

// Staff BFF handler (plan 16): checks and forwards; see the imported function.
export async function POST(request: NextRequest) {
  return staffLogout(request);
}
