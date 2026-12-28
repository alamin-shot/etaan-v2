import Image from "next/image";
import Link from "next/link";

import { getDictionary } from "@/lib/i18n/get-dictionary";
import { fill } from "@/lib/text/fill";
import { getBrand } from "@/services/content/get-brand";

// The logo staff uploaded (plan 27); without one, the shop's name as text (D-030).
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
      className="text-lg font-bold tracking-tight md:text-2xl"
    >
      {logo ? (
        <Image
          src={logo.src}
          alt=""
          width={logo.width}
          height={logo.height}
          sizes="160px"
          loading="eager"
          className="h-8 w-auto max-w-32 object-contain object-left md:h-9 md:max-w-40"
        />
      ) : (
        name
      )}
    </Link>
  );
}
