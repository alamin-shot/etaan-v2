import { describe, expect, it } from "vitest";

import { codeOf, dataOf, staffSignIn } from "../../helpers/mock-admin";
import {
  adminCall,
  liveProduct,
  newProduct,
} from "../../helpers/mock-admin-editor";
import { photosFor, tinyWebp, uploadPhoto } from "../../helpers/mock-media";
import { testRouter } from "../../helpers/mock-router";

const target = async (token: string) => {
  const res = await adminCall("POST", "/admin/media/upload-url", token, {
    contentType: "image/webp",
    bytes: (await tinyWebp()).length,
    width: 4,
    height: 5,
  });
  return dataOf<{ mediaId: string }>(res.body).mediaId;
};

describe("mock photo uploads (L1, D-264)", () => {
  it("only stores the announced WebP, and only after confirm is it public", async () => {
    const { tokens } = await staffSignIn("catalog@staff.test");
    const token = tokens.accessToken;
    const id = await target(token);
    const confirm = () =>
      adminCall("POST", `/admin/media/${id}/confirm`, token);
    expect((await confirm()).status).toBe(404);
    const wrong = await tinyWebp(8, 8);
    const bad = await adminCall("PUT", `/admin/media/${id}/upload`, token, {
      contentType: "image/webp",
      data: wrong.toString("base64"),
    });
    expect(bad.status).toBe(422);
    const media = await testRouter({ method: "GET", path: `/media/${id}` });
    expect(media.status).toBe(404);
    const mediaId = await uploadPhoto(token);
    const ready = await testRouter({
      method: "GET",
      path: `/media/${mediaId}`,
    });
    expect(ready.status).toBe(200);
    const viewer = await staffSignIn("viewer@staff.test");
    const denied = await adminCall(
      "POST",
      "/admin/media/upload-url",
      viewer.tokens.accessToken,
      { contentType: "image/webp", bytes: 10, width: 4, height: 5 },
    );
    expect(denied.status).toBe(403);
  });

  it("publishing needs a photo for every colour; the shop shows uploaded photos", async () => {
    const { tokens } = await staffSignIn("catalog@staff.test");
    const token = tokens.accessToken;
    const half = newProduct({
      status: "active",
      photos: await photosFor(token, ["white"]),
    });
    const refused = await adminCall("POST", "/admin/products", token, half);
    expect(codeOf(refused.body)).toBe("VALIDATION_FAILED");
    const unknown = newProduct({
      photos: [{ mediaId: "med_0000000000", colour: "white", alt: "x" }],
    });
    expect(
      (await adminCall("POST", "/admin/products", token, unknown)).status,
    ).toBe(422);
    const input = await liveProduct(token);
    expect(
      (await adminCall("POST", "/admin/products", token, input)).status,
    ).toBe(201);
    const shop = await testRouter({
      method: "GET",
      path: `/catalog/products/${input.slug}`,
    });
    const { colours } = dataOf<{
      colours: { images: { src: string; alt: string }[] }[];
    }>(shop.body);
    expect(colours[0]?.images[0]?.src).toMatch(/^\/api\/media\/med_/);
    expect(colours[0]?.images[0]?.alt).toBe("Test photo, white");
  });
});
