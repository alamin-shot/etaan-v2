import { afterEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";

import { checkCatalogItem } from "@/lib/proxy/check-catalog-item";

const reply = (response: Response) =>
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => response),
  );
const check = (path: string) =>
  checkCatalogItem(new NextRequest(`http://localhost${path}`));

afterEach(() => vi.unstubAllGlobals());

describe("checkCatalogItem (D-219, D-262)", () => {
  it("a former slug is 'moved' to the current one", async () => {
    reply(Response.json({ redirectTo: "/p/new-slug" }));
    expect(await check("/p/old-slug")).toEqual({
      kind: "moved",
      to: "/p/new-slug",
    });
  });

  it("a category's former path is 'moved' to its current path (L3)", async () => {
    reply(Response.json({ redirectTo: "/c/men/linen-shirts" }));
    expect(await check("/c/men/linen")).toEqual({
      kind: "moved",
      to: "/c/men/linen-shirts",
    });
    reply(Response.json({ redirectTo: "/c/men/a/b/c" }));
    expect(await check("/c/men/old")).toEqual({ kind: "exists" });
  });

  it("an off-site or odd redirect target is ignored (counts as exists)", async () => {
    reply(Response.json({ redirectTo: "https://evil.test/p/x" }));
    expect(await check("/p/odd-target")).toEqual({ kind: "exists" });
  });

  it("404 is missing; a bad slug is missing without asking; a timeout counts as exists", async () => {
    reply(new Response(null, { status: 404 }));
    expect(await check("/p/nothing-here")).toEqual({ kind: "missing" });
    expect(await check("/p/Bad_Slug")).toEqual({ kind: "missing" });
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => {
        throw new Error("timeout");
      }),
    );
    expect(await check("/p/unknown-now")).toEqual({ kind: "exists" });
  });

  it("an address that existed a moment ago is 'moved' at once after a change (plan 19)", async () => {
    reply(new Response(null, { status: 204 }));
    expect(await check("/p/was-here")).toEqual({ kind: "exists" });
    reply(Response.json({ redirectTo: "/p/now-here" }));
    expect(await check("/p/was-here")).toEqual({
      kind: "moved",
      to: "/p/now-here",
    });
    reply(new Response(null, { status: 204 }));
    expect(await check("/c/men/was")).toEqual({ kind: "exists" });
    reply(Response.json({ redirectTo: "/c/men/now" }));
    expect(await check("/c/men/was")).toEqual({
      kind: "moved",
      to: "/c/men/now",
    });
  });
});
