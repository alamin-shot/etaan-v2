import type { Metadata } from "next";
import { AccountOrdersView } from "@/components/pages/account-orders";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { buildMetadata } from "@/lib/seo/build-metadata";

// Account pages are never indexed. Protected by proxy.ts and requireUser.
export async function generateMetadata(): Promise<Metadata> {
  const [t, seo] = await Promise.all([
    getDictionary("orders"),
    getDictionary("seo"),
  ]);
  return buildMetadata({
    path: "/account/orders",
    title: t.myOrders,
    description: seo.siteDescription,
    noindex: true,
  });
}

export default function AccountOrdersPage({
  searchParams,
}: PageProps<"/account/orders">) {
  return <AccountOrdersView searchParams={searchParams} />;
}
