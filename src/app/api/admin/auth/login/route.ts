import type { NextRequest } from "next/server";

import { staffLogin } from "@/lib/api-handlers/admin/staff-login";

// Staff BFF handler (plan 16): checks and forwards; see the imported function.
export async function POST(request: NextRequest) {
  return staffLogin(request);
}
