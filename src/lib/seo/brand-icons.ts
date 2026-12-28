import type { Metadata } from "next";

import type { Brand } from "@/types/config/site";

// The tab icon: what staff uploaded (PNG, 512 px), else public/icon.svg.
export const brandIcons = ({ icon }: Pick<Brand, "icon">): Metadata["icons"] =>
  icon
    ? {
        icon: {
          url: icon.src,
          type: "image/png",
          sizes: `${icon.width}x${icon.height}`,
        },
        apple: icon.src,
      }
    : { icon: { url: "/icon.svg", type: "image/svg+xml", sizes: "any" } };
