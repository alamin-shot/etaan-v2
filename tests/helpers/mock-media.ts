import sharp from "sharp";

import { dataOf } from "./mock-admin";
import { adminCall } from "./mock-admin-editor";

// A real (tiny) WebP, so the mock's header check passes.
export const tinyWebp = (width = 4, height = 5) =>
  sharp({
    create: {
      width,
      height,
      channels: 3,
      background: { r: 120, g: 120, b: 120 },
    },
  })
    .webp()
    .toBuffer();

// The three upload steps against the mock (L1, D-264) → the confirmed media id.
export async function uploadPhoto(token: string) {
  const bytes = await tinyWebp();
  const target = await adminCall("POST", "/admin/media/upload-url", token, {
    contentType: "image/webp",
    bytes: bytes.length,
    width: 4,
    height: 5,
  });
  const { mediaId } = dataOf<{ mediaId: string }>(target.body);
  await adminCall("PUT", `/admin/media/${mediaId}/upload`, token, {
    contentType: "image/webp",
    data: bytes.toString("base64"),
  });
  await adminCall("POST", `/admin/media/${mediaId}/confirm`, token);
  return mediaId;
}

// One uploaded photo per colour, as the editor sends them.
export async function photosFor(token: string, colours: string[]) {
  return Promise.all(
    colours.map(async (colour) => ({
      mediaId: await uploadPhoto(token),
      colour,
      alt: `Test photo, ${colour}`,
    })),
  );
}
