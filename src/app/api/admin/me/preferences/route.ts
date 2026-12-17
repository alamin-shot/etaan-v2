import type { NextRequest } from "next/server";

import { staffPreferences } from "@/lib/api-handlers/admin/staff-preferences";

// Staff BFF handler (plan 16): checks and forwards; see the imported function.
export async function PATCH(request: NextRequest) {
  return staffPreferences(request);
}
