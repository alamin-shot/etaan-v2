import type { Metadata } from "next";
import { AccountView } from "@/components/pages/account";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { buildMetadata } from "@/lib/seo/build-metadata";

// Account pages are never indexed (§3.7 exempt list). Protected by proxy.ts and requireUser.
export async function generateMetadata(): Promise<Metadata> {
  const [t, seo] = await Promise.all([
    getDictionary("auth"),
    getDictionary("seo"),
  ]);
  return buildMetadata({
    path: "/account",
    title: t.accountTitle,
    description: seo.siteDescription,
    noindex: true,
  });
}

export default function AccountPage() {
  return <AccountView />;
}
