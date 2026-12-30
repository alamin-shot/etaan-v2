import "server-only";

import type { NextRequest } from "next/server";

import { env } from "@/config/env";
import { storefrontKey } from "@/lib/data-source/storefront-key";
import { serverPublicHttp } from "@/lib/http/server-public-http";

const FILE_ID = /^[a-zA-Z0-9_-]{1,120}$/;
const START_LIMIT_MS = 15_000;
const ASK_WITH = ["range", "if-range", "if-none-match"] as const;
const PASS_ON = [
  "content-type",
  "content-length",
  "content-range",
  "etag",
] as const;
const ANSWERS = [200, 206, 304, 416];

const notFound = () =>
  new Response(null, { status: 404, headers: { "Cache-Control": "no-store" } });

// GET /media/video/{id}: a banner's video, passed on piece by piece while it arrives, never held in
// memory. Browsers ask for parts of it (Range); iPhones play nothing without an answer to that.
export async function mediaVideo(request: NextRequest, id: string) {
  if (env.MOCK_BACKEND === "true" || !FILE_ID.test(id)) return notFound();
  const start = new AbortController();
  const timer = setTimeout(() => start.abort(), START_LIMIT_MS);
  const asked = ASK_WITH.flatMap((name) => {
    const value = request.headers.get(name);
    return value ? [[name, value]] : [];
  });
  try {
    const answer = await serverPublicHttp.request<ReadableStream>({
      method: request.method,
      url: `/media/video/${id}`,
      adapter: "fetch",
      responseType: "stream",
      // The start has its own limit; a long film may take as long as it plays.
      timeout: 0,
      // A visitor who leaves closes the stream, which ends the backend's answer too.
      signal: start.signal,
      headers: {
        ...storefrontKey,
        Accept: "*/*",
        ...Object.fromEntries(asked),
      },
    });
    if (!ANSWERS.includes(answer.status)) {
      await answer.data?.cancel();
      return notFound();
    }
    const headers = new Headers({
      "Accept-Ranges": "bytes",
      "Cache-Control":
        answer.status === 416
          ? "no-store"
          : "public, max-age=31536000, immutable",
    });
    for (const name of PASS_ON) {
      const value: unknown = answer.headers[name];
      if (typeof value === "string") headers.set(name, value);
    }
    // 304: the visitor's copy is still right, and such an answer may have no body.
    const body = answer.status === 304 ? null : answer.data;
    return new Response(body, { status: answer.status, headers });
  } catch {
    return notFound();
  } finally {
    clearTimeout(timer);
  }
}
