import type { NextRequest } from "next/server";

import { staffPageSeoList } from "@/lib/api-handlers/admin/staff-page-seo";

// Staff BFF handler (L4): checks and forwards; see the imported function.
export async function GET(request: NextRequest) {
  return staffPageSeoList(request);
}
