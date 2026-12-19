import type { NextConfig } from "next";

// Strict list of remote image hosts (§5.4): only the backend's photo host, when set (D-264).
export const images = (publicOrigin?: string): NextConfig["images"] => ({
  formats: ["image/avif", "image/webp"],
  // Fewer widths than the default 15: every photo lists them all in the HTML, which made the page
  // itself large (D-222). 750 = most phones, 1200 = sharp phones and laptops.
  deviceSizes: [640, 750, 1200, 1920, 2560],
  imageSizes: [64, 128, 256, 384],
  remotePatterns: publicOrigin ? [new URL(`${publicOrigin}/**`)] : [],
});
