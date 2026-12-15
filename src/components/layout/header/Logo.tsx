import Link from "next/link";

import { siteConfig } from "@/config/site/site";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { fill } from "@/lib/text/fill";

// Text logo until the real brand mark is provided (D-030).
export async function Logo() {
  const t = await getDictionary("common");
  return (
    <Link
      href={"/"}
      prefetch={false}
      aria-label={fill(t.brandHome, { brand: siteConfig.name })}
      className="text-lg font-bold tracking-tight md:text-2xl"
    >
      {siteConfig.name}
    </Link>
  );
}
