import { describe, expect, it } from "vitest";

import { codeOf, dataOf, staffSignIn } from "../../helpers/mock-admin";
import { adminCall } from "../../helpers/mock-admin-editor";
import { testRouter } from "../../helpers/mock-router";

type Page = { id: string; type: string; title: string; version: number };
const token = async (email: string) =>
  (await staffSignIn(email)).tokens.accessToken;
const publicSeo = async () =>
  dataOf<{ pages: Record<string, { title: string }> }>(
    (await testRouter({ method: "GET", path: "/content/page-seo" })).body,
  ).pages;

// Page SEO (L4, D-278): staff edit with a version check; the shop reads only saved text.
describe("page SEO mock", () => {
  it("lists home, the content pages and the size guide", async () => {
    const t = await token("content@staff.test");
    const list = dataOf<{ items: Page[] }>(
      (await adminCall("GET", "/admin/seo/pages", t)).body,
    );
    expect(list.items.map((p) => p.id)).toEqual([
      "home",
      "about",
      "contact",
      "faq",
      "shipping",
      "returns-policy",
      "privacy",
      "terms",
      "size-guide",
    ]);
    expect(list.items[0]?.type).toBe("home");
  });

  it("saves, refuses a stale version, and the shop sees only non-empty text", async () => {
    const t = await token("catalog@staff.test");
    const path = "/admin/seo/pages/page/faq";
    const before = dataOf<Page>((await adminCall("GET", path, t)).body);
    const save = (version: number, title: string) =>
      adminCall("PUT", path, t, { title, description: "", version });
    const saved = await save(before.version, "Questions about orders");
    expect(dataOf<Page>(saved.body)).toMatchObject({
      title: "Questions about orders",
      version: before.version + 1,
    });
    expect((await publicSeo()).faq?.title).toBe("Questions about orders");
    const stale = await save(before.version, "Old");
    expect(stale.status).toBe(409);
    expect(codeOf(stale.body)).toBe("VERSION_CONFLICT");
    await save(before.version + 1, "");
    expect((await publicSeo()).faq).toBeUndefined();
  });

  it("checks type, id, length and permission", async () => {
    const owner = await token("owner@staff.test");
    const body = { title: "x", description: "", version: 1 };
    const put = (path: string, t: string, b: object = body) =>
      adminCall("PUT", `/admin/seo/pages/${path}`, t, b);
    expect((await put("page/home", owner)).status).toBe(404);
    expect((await put("home/about", owner)).status).toBe(404);
    expect((await put("page/nowhere", owner)).status).toBe(404);
    expect(
      (await put("home/home", owner, { ...body, title: "x".repeat(61) }))
        .status,
    ).toBe(422);
    const viewer = await token("viewer@staff.test");
    expect(
      (await adminCall("GET", "/admin/seo/pages/home/home", viewer)).status,
    ).toBe(200);
    expect((await put("home/home", viewer)).status).toBe(403);
    const orders = await token("orders@staff.test");
    expect((await adminCall("GET", "/admin/seo/pages", orders)).status).toBe(
      403,
    );
  });
});
