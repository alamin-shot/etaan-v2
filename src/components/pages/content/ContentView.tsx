import { notFound } from "next/navigation";

import { ContactDetails } from "./sections/ContactDetails";
import { ContentBlocks } from "./sections/ContentBlocks";
import { FaqSection } from "./sections/FaqSection";
import { SimplePage } from "@/components/shared/simple-page";
import { isShopPage } from "@/lib/content/is-shop-page";
import { formatLongDate } from "@/lib/date/format-long-date";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { fill } from "@/lib/text/fill";
import { getContentPageCached } from "@/services/content/get-content-page-cached";
import type { ContentViewProps } from "@/types/components/pages/content";

// About, contact, FAQ and policy pages: structured blocks from the content API (§14.4, D-221).
export async function ContentView({ slug }: ContentViewProps) {
  if (!isShopPage(slug)) notFound();
  const [result, t] = await Promise.all([
    getContentPageCached(slug),
    getDictionary("content"),
  ]);
  if (!result.ok) {
    if (result.error.status === 404) notFound();
    throw new Error(`Content page ${result.error.code}`);
  }
  const { title, blocks, faq, updatedAt } = result.data;
  return (
    <SimplePage title={title}>
      <div className="flex max-w-3xl flex-col gap-4">
        {slug === "contact" ? <ContactDetails /> : null}
        <ContentBlocks blocks={blocks} />
        {faq?.length ? <FaqSection faq={faq} jumpLabel={t.onThisPage} /> : null}
        <p className="pt-4 text-sm text-fg-muted">
          <time dateTime={updatedAt}>
            {fill(t.updated, { date: formatLongDate(updatedAt) })}
          </time>
        </p>
      </div>
    </SimplePage>
  );
}
