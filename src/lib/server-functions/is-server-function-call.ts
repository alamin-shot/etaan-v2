import type { NextRequest } from "next/server";

// A Server Function call is a POST to the page the visitor is on, with this header (Next.js docs).
export const isServerFunctionCall = (request: NextRequest) =>
  request.method === "POST" && request.headers.has("next-action");
