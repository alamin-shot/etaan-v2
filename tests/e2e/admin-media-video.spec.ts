import { expect, test } from "@playwright/test";

import { REAL_URL } from "../helpers/e2e-servers";

test("parts of a video file, as iPhones ask for them", async ({ request }) => {
  const file = `${REAL_URL}/media/video/tall`;
  const part = await request.get(file, { headers: { range: "bytes=0-1" } });
  expect(part.status()).toBe(206);
  expect(part.headers()).toMatchObject({
    "content-type": "video/mp4",
    "content-range": "bytes 0-1/3679411",
    "cache-control": "public, max-age=31536000, immutable",
  });
  expect(await part.body()).toHaveLength(2);
  const whole = await request.get(file);
  expect(whole.status()).toBe(200);
  expect(await whole.body()).toHaveLength(3_679_411);
  // A copy the visitor has already, and a part of a copy that is no longer the right one.
  const etag = whole.headers().etag ?? "";
  const again = { "if-none-match": etag };
  expect((await request.get(file, { headers: again })).status()).toBe(304);
  const old = { range: "bytes=0-1", "if-range": '"old"' };
  expect((await request.get(file, { headers: old })).status()).toBe(200);
  expect((await request.get(`${file}/../..%2f`)).status()).toBe(404);
});
