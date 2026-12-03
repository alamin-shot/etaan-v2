import type { NextConfig } from "next";

// Strict list of remote image hosts (§5.4). Empty until the image CDN is known.
export const images: NextConfig["images"] = {
  formats: ["image/avif", "image/webp"],
  remotePatterns: [],
};
