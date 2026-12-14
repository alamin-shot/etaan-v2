import type { NextRequest } from "next/server";

import { forwardPublicRead } from "@/lib/api-proxy/forward-public-read";

// Same-origin BFF catch-all (§11.2): the browser never calls the backend directly.
export async function GET(
  request: NextRequest,
  context: RouteContext<"/api/[...path]">,
) {
  const { path } = await context.params;
  return forwardPublicRead(request, path);
}
