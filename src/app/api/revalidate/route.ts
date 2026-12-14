import type { NextRequest } from "next/server";

import { revalidateTags } from "@/lib/api-handlers/revalidate-tags";

// Signed cache refresh for changes made outside our admin (D-153).
export async function POST(request: NextRequest) {
  return revalidateTags(request);
}
