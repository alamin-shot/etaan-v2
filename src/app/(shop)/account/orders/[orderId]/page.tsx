import type { Metadata } from "next";
import { AccountOrderView } from "@/components/pages/account-order";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { buildMetadata } from "@/lib/seo/build-metadata";

// Account pages are never indexed; the canonical has no order id.
export async function generateMetadata(): Promise<Metadata> {
  const [t, seo] = await Promise.all([
    getDictionary("orders"),
    getDictionary("seo"),
  ]);
  return buildMetadata({
    path: "/account/orders",
    title: t.yourOrder,
    description: seo.siteDescription,
    noindex: true,
  });
}

export default function AccountOrderPage({
  params,
}: PageProps<"/account/orders/[orderId]">) {
  return <AccountOrderView params={params} />;
}
