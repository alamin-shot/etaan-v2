import type { Metadata } from "next";
import { OrderSuccessView } from "@/components/pages/order-success";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { buildMetadata } from "@/lib/seo/build-metadata";

// Order pages are never indexed (§3.7 exempt list); the canonical has no order id.
export async function generateMetadata(): Promise<Metadata> {
  const [t, seo] = await Promise.all([
    getDictionary("orders"),
    getDictionary("seo"),
  ]);
  return buildMetadata({
    path: "/",
    title: t.placedTitle,
    description: seo.siteDescription,
    noindex: true,
  });
}

export default function OrderSuccessPage({
  params,
}: PageProps<"/order/[orderId]/success">) {
  return <OrderSuccessView params={params} />;
}
