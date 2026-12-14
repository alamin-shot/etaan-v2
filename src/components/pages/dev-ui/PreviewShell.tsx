import Link from "next/link";

import { LOCALES } from "@/constants/locales";
import type { PreviewShellProps } from "@/types/components/pages/dev-ui";

export function PreviewShell({ locale, copy, children }: PreviewShellProps) {
  return (
    <div className="mx-auto max-w-page px-gutter py-8">
      <header className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-border pb-4">
        <div>
          <h1 className="text-3xl font-bold">{copy.title}</h1>
          <p className="text-sm text-fg-muted">{copy.note}</p>
        </div>
        <nav aria-label="Language" className="flex gap-4 text-sm">
          {LOCALES.map((l) => (
            <Link
              key={l}
              href={`/${l}/dev/ui`}
              aria-current={l === locale ? "page" : undefined}
              className="underline-offset-4 aria-[current=page]:font-bold aria-[current=page]:underline"
            >
              {l.toUpperCase()}
            </Link>
          ))}
        </nav>
      </header>
      <div className="flex flex-col gap-12">{children}</div>
    </div>
  );
}
