import { done, ok, refuse } from "./answer.mjs";

const PART_BYTES = 3 * 1024 * 1024;
const videos = new Map();

const cut = (name) => ({
  sources: [
    {
      src: `/media/video/${name}`,
      type: `video/mp4; codecs="av01.0.0${name === "wide" ? 8 : 5}M.08"`,
    },
  ],
});
// "Processing" until it has been asked for once.
function answer(video) {
  const { videoId, asked } = video;
  const ready = asked > 0;
  return {
    videoId,
    status: ready ? "ready" : "processing",
    problem: null,
    desktop: ready ? cut("wide") : null,
    mobile: ready ? cut("tall") : null,
  };
}

// The videos of the home page banners (BACKEND-VIDEO §1), kept in memory.
export const VIDEOS = {
  "POST /videos": ({ body: { bytes } }) => {
    const videoId = `vid_${String(videos.size + 1).padStart(12, "0")}`;
    const parts = Math.ceil(bytes / PART_BYTES);
    videos.set(videoId, { videoId, bytes, parts, got: [], fails: 1, asked: 0 });
    return ok({ videoId, partBytes: PART_BYTES, parts });
  },
  "PUT /videos/:id/parts/:part": ({ params, body }) => {
    const video = videos.get(params.id);
    // The second piece gets lost once: ours must send it again.
    if (params.part === "2" && video.fails-- > 0)
      return refuse(503, "INTERNAL");
    video.got[params.part - 1] = Buffer.from(body.data, "base64").length;
    return done;
  },
  "POST /videos/:id/complete": ({ params }) => {
    const video = videos.get(params.id);
    const total = video.got.reduce((sum, bytes) => sum + bytes, 0);
    return total === video.bytes
      ? ok(answer(video))
      : refuse(422, "VALIDATION_FAILED");
  },
  "GET /videos/:id": ({ params }) => {
    const video = videos.get(params.id);
    video.asked++;
    return ok(answer(video));
  },
};

/** A saved section with everything about its video, as staff get it back. */
export function withFullVideo(section) {
  const video = section.video && videos.get(section.video.videoId);
  return video
    ? { ...section, video: { ...answer(video), alt: section.video.alt } }
    : section;
}
