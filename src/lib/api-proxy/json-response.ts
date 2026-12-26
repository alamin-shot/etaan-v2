import { NextResponse } from "next/server";

import type { AppError } from "@/types/api/result";

// Every /api answer: the contract envelope, never cached by browsers or shared caches.
const HEADERS = { "Cache-Control": "no-store" };

export function jsonData(data: unknown, meta: unknown, requestId: string) {
  const body = meta === undefined ? { data } : { data, meta };
  return NextResponse.json(body, {
    status: 200,
    headers: { ...HEADERS, "x-request-id": requestId },
  });
}

export function jsonNoContent(requestId: string) {
  return new NextResponse(null, {
    status: 204,
    headers: { ...HEADERS, "x-request-id": requestId },
  });
}

// The error envelope (API-CONTRACTS). Network failures to the backend become 503 UNAVAILABLE.
export function jsonError(error: AppError, requestId: string) {
  const status = error.status >= 400 ? error.status : 503;
  const { code, message, fieldErrors, meta } = error;
  return NextResponse.json(
    {
      error: {
        status,
        code,
        message,
        ...(fieldErrors && { fieldErrors }),
        ...(meta && { meta }),
        requestId,
      },
    },
    { status, headers: { ...HEADERS, "x-request-id": requestId } },
  );
}

export function jsonErrorOf(
  status: number,
  code: string,
  message: string,
  requestId: string,
) {
  return jsonError(
    { status, code, message, isNetwork: false, isCancelled: false },
    requestId,
  );
}
