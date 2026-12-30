import { beforeEach, describe, expect, it, vi } from "vitest";

import { VIDEO_LIMITS } from "@/constants/admin/video";
import { checkVideoFile } from "@/lib/media/check-video-file";
import { sendVideo } from "@/lib/media/send-video";

const calls = vi.hoisted(() => ({
  startVideo: vi.fn(),
  sendVideoPart: vi.fn(),
  finishVideo: vi.fn(),
}));
vi.mock("@/services/admin/videos", () => calls);
vi.mock("@/constants/admin/video", async (original) => ({
  ...(await original<object>()),
  VIDEO_RETRY_MS: 0,
}));

const refused = (status: number, code = "INTERNAL") => ({
  ok: false,
  error: { status, code, isNetwork: false },
});
const film = { videoId: "vid_1" };
const file = new File(["0123456789"], "film.mov");
const start = { contentType: "video/quicktime", bytes: 10 } as const;
const send = (signal = new AbortController().signal, seen = vi.fn()) =>
  sendVideo(file, start, seen, signal);

describe("sending a banner's video in pieces (D-344)", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    const data = { videoId: "vid_1", partBytes: 4, parts: 3 };
    calls.startVideo.mockResolvedValue({ ok: true, data });
    calls.sendVideoPart.mockResolvedValue({ ok: true });
    calls.finishVideo.mockResolvedValue({ ok: true, data: film });
  });

  it("every piece in order, a lost one again, then done", async () => {
    calls.sendVideoPart.mockResolvedValueOnce(refused(503));
    const seen = vi.fn();
    expect(await send(undefined, seen)).toBe(film);
    const sent = calls.sendVideoPart.mock.calls;
    expect(sent.map(([, part, piece]) => [part, piece.size])).toEqual([
      [1, 4],
      [1, 4],
      [2, 4],
      [3, 2],
    ]);
    expect(seen.mock.calls.flat()).toEqual([33, 67, 100]);
  });

  it("gives up on a refusal, after four tries, and when stopped", async () => {
    calls.sendVideoPart.mockResolvedValue(refused(403));
    expect(await send()).toBe("uploadFailed");
    expect(calls.sendVideoPart).toHaveBeenCalledTimes(1);
    calls.sendVideoPart.mockResolvedValue(refused(500));
    expect(await send()).toBe("uploadFailed");
    expect(calls.sendVideoPart).toHaveBeenCalledTimes(5);
    expect(await send(AbortSignal.abort())).toBe("uploadFailed");
    expect(calls.sendVideoPart).toHaveBeenCalledTimes(5);
    expect(calls.finishVideo).not.toHaveBeenCalled();
  });

  it("goes on when the staff session was renewed on the way", async () => {
    const renewed = refused(401, "NOT_REPLAYED");
    calls.startVideo.mockResolvedValueOnce(refused(502));
    calls.sendVideoPart.mockResolvedValueOnce(renewed);
    calls.finishVideo.mockResolvedValueOnce(renewed);
    expect(await send()).toBe(film);
    expect(calls.sendVideoPart).toHaveBeenCalledTimes(4);
    expect(calls.finishVideo).toHaveBeenCalledTimes(2);
    // The same key, so the backend makes one upload.
    const [first, second] = calls.startVideo.mock.calls;
    expect(first?.[1]).toBeTruthy();
    expect(second?.[1]).toBe(first?.[1]);
  });

  it("tells a server without room from a lost connection", async () => {
    calls.startVideo.mockResolvedValue(refused(503, "UNAVAILABLE"));
    expect(await send()).toBe("unavailable");
    const lost = { status: 0, code: "UNAVAILABLE", isNetwork: true };
    calls.startVideo.mockResolvedValue({ ok: false, error: lost });
    expect(await send()).toBe("uploadFailed");
    expect(calls.startVideo).toHaveBeenCalledTimes(8);
  });

  it("takes MP4 and MOV up to 200 MB, also when the type is unknown", () => {
    const check = (name: string, type: string, size = 5) =>
      checkVideoFile({ name, type, size });
    expect(check("a.MOV", "")).toEqual({
      contentType: "video/quicktime",
      bytes: 5,
    });
    expect(check("a.mp4", "video/mp4")).toMatchObject({
      contentType: "video/mp4",
    });
    expect(check("a.webm", "video/webm")).toBe("badType");
    expect(check("a.mp4", "video/mp4", 0)).toBe("badType");
    expect(check("a.mp4", "video/mp4", VIDEO_LIMITS.bytes + 1)).toBe("tooBig");
  });
});
