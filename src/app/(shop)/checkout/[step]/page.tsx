import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CheckoutView } from "@/components/pages/checkout";
import { CHECKOUT_STEPS } from "@/constants/checkout/checkout";
import { isCheckoutStep } from "@/lib/checkout/is-checkout-step";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { buildMetadata } from "@/lib/seo/build-metadata";

export function generateStaticParams() {
  return CHECKOUT_STEPS.map((step) => ({ step }));
}

// Checkout is never indexed (§3.7 exempt list).
export async function generateMetadata({
  params,
}: PageProps<"/checkout/[step]">): Promise<Metadata> {
  const [{ step }, t, seo] = await Promise.all([
    params,
    getDictionary("checkout"),
    getDictionary("seo"),
  ]);
  return buildMetadata({
    path: `/checkout/${step}`,
    title: t.title,
    description: seo.siteDescription,
    noindex: true,
  });
}

export default async function CheckoutPage({
  params,
  searchParams,
}: PageProps<"/checkout/[step]">) {
  const { step } = await params;
  if (!isCheckoutStep(step)) notFound();
  return <CheckoutView step={step} searchParams={searchParams} />;
}
