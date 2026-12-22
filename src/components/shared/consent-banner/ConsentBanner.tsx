import Link from "next/link";

import { Button } from "@/components/ui/button";
import type { ConsentBannerProps } from "@/types/components/shared/consent-banner";

// Asks about statistics (D-046). A small bar over the page, so nothing moves; it never blocks the
// shop, and "Reject" is as easy as "Accept".
export function ConsentBanner({
  t,
  onAccept,
  onReject,
  onSettings,
}: ConsentBannerProps) {
  return (
    <section
      aria-label={t.title}
      data-consent-banner
      className="fixed inset-x-0 bottom-0 z-(--z-sticky) border-t border-border bg-bg"
    >
      <div className="mx-auto flex max-w-page flex-col gap-3 px-gutter py-4 md:flex-row md:items-center md:gap-8">
        <p className="flex-1 text-sm">
          {t.text}{" "}
          <Link href="/privacy" prefetch={false} className="underline">
            {t.privacy}
          </Link>
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <Button size="sm" onClick={onAccept}>
            {t.accept}
          </Button>
          <Button size="sm" onClick={onReject}>
            {t.reject}
          </Button>
          <Button size="sm" variant="link" onClick={onSettings}>
            {t.settings}
          </Button>
        </div>
      </div>
    </section>
  );
}
