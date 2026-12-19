import type { NextRequest } from "next/server";

import {
  staffCategories,
  staffCategoryCreate,
} from "@/lib/api-handlers/admin/staff-categories";

// Staff BFF handlers (L3): check and forward; see the imported functions.
export async function GET(request: NextRequest) {
  return staffCategories(request);
}

export async function POST(request: NextRequest) {
  return staffCategoryCreate(request);
}
