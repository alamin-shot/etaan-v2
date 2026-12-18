import type { NextRequest } from "next/server";

import { staffProductBulk } from "@/lib/api-handlers/admin/staff-product-bulk";

// Staff BFF handler (plan 17): checks and forwards; see the imported function.
export async function POST(request: NextRequest) {
  return staffProductBulk(request);
}
