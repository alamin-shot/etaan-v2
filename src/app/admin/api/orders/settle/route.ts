import type { NextRequest } from "next/server";

import { staffOrdersSettle } from "@/lib/api-handlers/admin/staff-orders";

// Staff BFF handler (L11): checks and forwards; see the imported function.
export async function POST(request: NextRequest) {
  return staffOrdersSettle(request);
}
