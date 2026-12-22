import "server-only";

import { cookies } from "next/headers";
import { NextResponse } from "next/server";

// Copies the cookies a handler set on its response to the browser. Clearing a cookie the browser
// does not have is skipped: every change makes Next.js render the current page again.
export async function applyCookies(response: Response) {
  if (!(response instanceof NextResponse)) return;
  const changes = response.cookies.getAll();
  if (changes.length === 0) return;
  const jar = await cookies();
  for (const cookie of changes) {
    if (cookie.maxAge === 0 && !jar.has(cookie.name)) continue;
    jar.set(cookie);
  }
}
