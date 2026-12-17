import { Suspense } from "react";

import { MailboxMessages } from "./sections/MailboxMessages";
import { Loader } from "@/components/shared/loader";
import { Button } from "@/components/ui/button";
import { getDictionary } from "@/lib/i18n/get-dictionary";

// /demo/mailbox (D-229): what this browser "received" from the mock. Test sites only.
export async function MailboxView() {
  const t = await getDictionary("auth");
  return (
    <div className="mx-auto flex max-w-page flex-col gap-4 px-gutter pt-8 pb-section">
      <h1 className="text-2xl font-bold caps">{t.mailboxTitle}</h1>
      <p className="text-fg-muted">{t.mailboxIntro}</p>
      <Button
        href="/demo/mailbox"
        variant="outline"
        size="sm"
        className="self-start"
      >
        {t.mailboxRefresh}
      </Button>
      <Suspense fallback={<Loader variant="section" />}>
        <MailboxMessages t={t} />
      </Suspense>
    </div>
  );
}
