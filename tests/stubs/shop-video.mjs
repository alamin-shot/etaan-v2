import { createReadStream, statSync } from "node:fs";

import { home } from "./admin/content.mjs";

const FILE = (name) => `public/video/home-hero-1-${name}.av1.mp4`;

// GET /media/video/{id}, with Range (BACKEND-VIDEO §4).
export function sendVideo(req, res) {
  const file = FILE(req.url.endsWith("wide") ? "wide" : "tall");
  const { size } = statSync(file);
  // A file never changes, so its size will do as its mark here.
  const etag = `"${size}"`;
  if (req.headers["if-none-match"] === etag)
    return res.writeHead(304, { etag }).end();
  const same = (req.headers["if-range"] ?? etag) === etag;
  const asked = same && /^bytes=(\d+)-(\d*)$/.exec(req.headers.range ?? "");
  const start = Number(asked ? asked[1] : 0);
  const end = asked && asked[2] ? Number(asked[2]) : size - 1;
  res.writeHead(asked ? 206 : 200, {
    "content-type": "video/mp4",
    "accept-ranges": "bytes",
    etag,
    "content-length": end - start + 1,
    ...(asked && { "content-range": `bytes ${start}-${end}/${size}` }),
  });
  if (req.method === "HEAD") return res.end();
  createReadStream(file, { start, end }).pipe(res);
}

const still = (alt) => ({
  src: "/mock/banners/promo-sale-desktop.webp",
  alt,
  width: 1920,
  height: 800,
});

/** GET /content/home: the shop's own sections, plus the banners staff saved with a video. */
export function withVideoBanners({ data }) {
  const banners = home.sections.filter(({ video }) => video);
  data.sections.push(
    ...banners.map(({ video, ...section }) => ({
      ...section,
      desktopImage: section.desktopImage ?? still(video.alt),
      mobileImage: section.mobileImage ?? still(video.alt),
      video: { desktop: video.desktop, mobile: video.mobile },
    })),
  );
}
