import "server-only";

import { callDataSource } from "@/lib/data-source/call-data-source";
import {
  mediaFileSchema,
  mediaIdSchema,
} from "@/validations/api/admin/media-schemas";

const notFound = () =>
  new Response(null, { status: 404, headers: { "Cache-Control": "no-store" } });

// GET /api/media/{id}: an uploaded photo (public, never changes once stored), unless the backend
// has a public image host of its own (D-264, D-288).
export async function mediaFile(id: string) {
  if (!mediaIdSchema.safeParse(id).success) return notFound();
  const result = await callDataSource(
    { method: "GET", path: `/media/${id}` },
    mediaFileSchema,
  );
  if (!result.ok) return notFound();
  return new Response(Buffer.from(result.data.data, "base64"), {
    headers: {
      "Content-Type": result.data.contentType,
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
