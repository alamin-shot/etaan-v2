import type { NextRequest } from "next/server";

import { staffProductCreate } from "@/lib/api-handlers/admin/staff-product-create";
import { staffProducts } from "@/lib/api-handlers/admin/staff-products";

// Staff BFF handlers (plan 17): check and forward; see the imported functions.
export async function GET(request: NextRequest) {
  return staffProducts(request);
}

export async function POST(request: NextRequest) {
  return staffProductCreate(request);
}
