import type { Metadata } from "next";
import { CartView } from "@/components/pages/cart";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { buildMetadata } from "@/lib/seo/build-metadata";

// The bag is never indexed (§3.7 exempt list).
export async function generateMetadata(): Promise<Metadata> {
  const [t, seo] = await Promise.all([
    getDictionary("cart"),
    getDictionary("seo"),
  ]);
  return buildMetadata({
    path: "/cart",
    title: t.yourBag,
    description: seo.siteDescription,
    noindex: true,
  });
}

export default function CartPage() {
  return <CartView />;
}
