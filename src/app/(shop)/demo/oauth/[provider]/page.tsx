import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { DemoOauthView } from "@/components/pages/demo-oauth";
import { OAUTH_PROVIDER_NAMES, OAUTH_PROVIDERS } from "@/constants/auth/oauth";
import { isDemoEnabled } from "@/lib/demo/is-demo-enabled";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { fill } from "@/lib/text/fill";
import { buildMetadata } from "@/lib/seo/build-metadata";
import { oauthProviderSchema } from "@/validations/api/auth/oauth-schemas";

export function generateStaticParams() {
  return OAUTH_PROVIDERS.map((provider) => ({ provider }));
}

// Demo only (D-229, D-243): checked again here after proxy.ts; never indexed.
export async function generateMetadata({
  params,
}: PageProps<"/demo/oauth/[provider]">): Promise<Metadata> {
  const { provider } = await params;
  const [t, seo] = await Promise.all([
    getDictionary("auth"),
    getDictionary("seo"),
  ]);
  const name = oauthProviderSchema.safeParse(provider);
  return buildMetadata({
    path: `/demo/oauth/${provider}`,
    title: fill(t.demoOauthTitle, {
      provider: name.success ? OAUTH_PROVIDER_NAMES[name.data] : provider,
    }),
    description: seo.siteDescription,
    noindex: true,
  });
}

export default async function DemoOauthPage({
  params,
  searchParams,
}: PageProps<"/demo/oauth/[provider]">) {
  const provider = oauthProviderSchema.safeParse((await params).provider);
  const demo = isDemoEnabled({
    MOCK_BACKEND: process.env.MOCK_BACKEND,
    VERCEL_ENV: process.env.VERCEL_ENV,
  });
  if (!demo || !provider.success) notFound();
  return <DemoOauthView provider={provider.data} searchParams={searchParams} />;
}
