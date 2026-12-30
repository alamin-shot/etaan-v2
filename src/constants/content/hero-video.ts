import type { BannerVideoCuts } from "@/types/api/content";

// The first hero video, from before staff could upload one (D-343). It plays only while the part
// "bannerVideo" is off; after that this file and public/video can go (D-344).
export const HERO_VIDEO: BannerVideoCuts = {
  desktop: {
    sources: [
      {
        src: "/video/home-hero-1-wide.av1.mp4",
        type: 'video/mp4; codecs="av01.0.08M.08"',
      },
      { src: "/video/home-hero-1-wide.h264.mp4", type: "video/mp4" },
    ],
  },
  mobile: {
    sources: [
      {
        src: "/video/home-hero-1-tall.av1.mp4",
        type: 'video/mp4; codecs="av01.0.05M.08"',
      },
      { src: "/video/home-hero-1-tall.h264.mp4", type: "video/mp4" },
    ],
  },
};
