import Link from "next/link";

import { BrandLogo } from "./BrandLogo";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { fill } from "@/lib/text/fill";
import { getBrand } from "@/services/content/get-brand";

// The logo as the way home (D-030, D-338); its link carries the shop's name.
export async function Logo() {
  const [t, { name, logo }] = await Promise.all([
    getDictionary("common"),
    getBrand(),
  ]);
  return (
    <Link
      href={"/"}
      prefetch={false}
      aria-label={fill(t.brandHome, { brand: name })}
      className="shrink-0"
    >
      <BrandLogo logo={logo} />
    </Link>
  );
}
