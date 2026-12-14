import Link from "next/link";

import type { EmptyResultsProps } from "@/types/components/shared/listing-results";

// Reference §17.5: "No products found" + "Use fewer filters or remove all" (a link to the clean view).
export function EmptyResults({
  title,
  text,
  linkLabel,
  href,
}: EmptyResultsProps) {
  return (
    <div className="flex flex-col items-center gap-2 py-16 text-center">
      <p className="text-lg font-bold">{title}</p>
      <p className="text-sm text-fg-muted">
        {text}{" "}
        <Link href={href} className="font-bold underline">
          {linkLabel}
        </Link>
      </p>
    </div>
  );
}
