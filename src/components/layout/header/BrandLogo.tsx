import Image from "next/image";

import { cn } from "@/lib/cn";
import type { BrandLogoProps } from "@/types/components/layout/header";

const SIZE = "h-9 w-auto max-w-40 object-contain object-left md:h-11";
const OWN = { width: 640, height: 306, sizes: "96px" };

// The logo staff uploaded, else our own: black on light, white on dark. The hidden one of the two is
// lazy, so the browser never loads it.
export function BrandLogo({ logo }: BrandLogoProps) {
  if (logo) {
    const { src, width, height } = logo;
    return (
      <Image
        {...{ src, width, height }}
        alt=""
        sizes="160px"
        loading="eager"
        className={SIZE}
      />
    );
  }
  return (
    <>
      <Image
        src="/brand/logo-black.png"
        alt=""
        {...OWN}
        className={cn(SIZE, "dark:hidden")}
      />
      <Image
        src="/brand/logo-white.png"
        alt=""
        {...OWN}
        className={cn(SIZE, "hidden dark:block")}
      />
    </>
  );
}
