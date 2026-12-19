import type { NextRequest } from "next/server";

const MAX_BYTES = 4_096;

// Small JSON bodies only; anything else → null (the caller answers 422). A product save with its
// photos and description needs more (PRODUCT_BODY_BYTES).
export async function readJsonBody(
  request: NextRequest,
  maxBytes = MAX_BYTES,
): Promise<unknown> {
  if (!request.headers.get("content-type")?.includes("application/json"))
    return null;
  const text = await request.text();
  if (text.length > maxBytes) return null;
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}
