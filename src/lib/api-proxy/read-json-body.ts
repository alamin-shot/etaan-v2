import type { NextRequest } from "next/server";

const MAX_BYTES = 4_096;

// Small JSON bodies only; anything else → null (the caller answers 422).
export async function readJsonBody(request: NextRequest): Promise<unknown> {
  if (!request.headers.get("content-type")?.includes("application/json"))
    return null;
  const text = await request.text();
  if (text.length > MAX_BYTES) return null;
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}
