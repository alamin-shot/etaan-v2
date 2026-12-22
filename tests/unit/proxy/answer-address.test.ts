import { NextRequest } from "next/server";
import { describe, expect, it, vi } from "vitest";

import { answerAddress } from "@/lib/proxy/answer-address";

const mediaFile = vi.hoisted(() => vi.fn());
vi.mock("@/lib/api-handlers/media-file", () => ({ mediaFile }));

const ask = (path: string, method = "GET") =>
  answerAddress(new NextRequest(`https://shop.test${path}`, { method }));

describe("addresses answered by proxy.ts (D-297)", () => {
  it("answers a photo with its handler", async () => {
    mediaFile.mockResolvedValue(new Response("photo"));
    const response = await ask("/media/med_1");
    expect(mediaFile).toHaveBeenCalledWith("med_1");
    expect(await response?.text()).toBe("photo");
  });

  it("leaves pages, other methods and broken addresses alone", async () => {
    mediaFile.mockClear();
    expect(await ask("/c/men/shirts")).toBeNull();
    expect(await ask("/media/med_1/more")).toBeNull();
    expect(await ask("/media/med_1", "POST")).toBeNull();
    expect(await ask("/media/%E0%A4%A")).toBeNull();
    expect(mediaFile).not.toHaveBeenCalled();
  });
});
