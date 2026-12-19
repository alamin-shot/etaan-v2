import type { NextRequest } from "next/server";

import { staffCategoryMove } from "@/lib/api-handlers/admin/staff-categories";

// Staff BFF handler (L3): checks and forwards; see the imported function.
export async function POST(request: NextRequest) {
  return staffCategoryMove(request);
}
