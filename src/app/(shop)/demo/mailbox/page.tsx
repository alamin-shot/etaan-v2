import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isDemoEnabled } from "@/lib/demo/is-demo-enabled";
import { MailboxView } from "@/components/pages/demo-mailbox";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { buildMetadata } from "@/lib/seo/build-metadata";

// Demo only (D-229): checked again here after proxy.ts; never indexed.
export async function generateMetadata(): Promise<Metadata> {
  const [t, seo] = await Promise.all([
    getDictionary("auth"),
    getDictionary("seo"),
  ]);
  return buildMetadata({
    path: "/demo/mailbox",
    title: t.mailboxTitle,
    description: seo.siteDescription,
    noindex: true,
  });
}

export default function DemoMailboxPage() {
  if (
    !isDemoEnabled({
      MOCK_BACKEND: process.env.MOCK_BACKEND,
      VERCEL_ENV: process.env.VERCEL_ENV,
    })
  ) {
    notFound();
  }
  return <MailboxView />;
}
