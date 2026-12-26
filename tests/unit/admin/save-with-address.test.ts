import { describe, expect, it, vi } from "vitest";

import { saveWithAddress } from "@/lib/admin/save-with-address";

const saver = (taken: readonly string[]) =>
  vi.fn((slug: string) =>
    Promise.resolve(
      taken.includes(slug)
        ? {
            ok: false as const,
            error: {
              status: 409,
              code: "SLUG_TAKEN" as const,
              message: "",
              requestId: "r",
              isNetwork: false,
              isCancelled: false,
            },
          }
        : { ok: true as const, data: slug, meta: undefined },
    ),
  );

describe("the address of a new thing (D-328)", () => {
  it("comes from the name, with a number when it is taken", async () => {
    expect(await saveWithAddress("Linen Shirt", saver([]))).toMatchObject({
      data: "linen-shirt",
    });
    const taken = ["linen-shirt", "linen-shirt-2"];
    expect(await saveWithAddress("Linen Shirt", saver(taken))).toMatchObject({
      data: "linen-shirt-3",
    });
  });

  it("works for a name in Bangla, and skips what the shop uses", async () => {
    expect(await saveWithAddress("পাঞ্জাবি", saver([]))).toMatchObject({
      data: expect.stringMatching(/^new-[a-z0-9]+$/),
    });
    const notLogin = (slug: string) => slug !== "login";
    expect(await saveWithAddress("Login", saver([]), notLogin)).toMatchObject({
      data: "login-2",
    });
  });
});
