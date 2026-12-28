import { done, ok, refuse } from "./answer.mjs";

const files = new Map();

// Photo uploads through our server (BACKEND-HANDOFF), kept in memory.
export const UPLOADS = {
  "POST /media/upload-url": ({ body: { width, height } }) => {
    const mediaId = `med_${String(files.size + 1).padStart(12, "0")}`;
    files.set(mediaId, { width, height });
    return ok({
      mediaId,
      upload: { url: `/media/${mediaId}/upload`, method: "PUT", headers: {} },
      expiresAt: new Date(Date.now() + 900_000).toISOString(),
    });
  },
  "PUT /media/:id/upload": ({ params, body }) => {
    Object.assign(files.get(params.id), body);
    return done;
  },
  "POST /media/:id/confirm": ({ params }) => {
    const { width, height } = files.get(params.id);
    return ok({
      mediaId: params.id,
      url: `/media/${params.id}`,
      width,
      height,
    });
  },
};

/** GET /media/{id}, or null when it isn't one of these. */
export function uploaded(id) {
  const file = files.get(id);
  if (!file) return null;
  const { contentType, data } = file;
  return data ? ok({ contentType, data }) : refuse(404, "NOT_FOUND");
}
