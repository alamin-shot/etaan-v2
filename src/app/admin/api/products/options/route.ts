import type { NextRequest } from "next/server";

import { staffProductOptions } from "@/lib/api-handlers/admin/staff-products";

// Staff BFF handler (plan 17): checks and forwards; see the imported function.
export async function GET(request: NextRequest) {
  return staffProductOptions(request);
}
