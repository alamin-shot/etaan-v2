import type { Metadata } from "next";
import { LoginView } from "@/components/pages/login";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { buildMetadata } from "@/lib/seo/build-metadata";

// Sign-in pages are never indexed (§3.7 exempt list).
export async function generateMetadata(): Promise<Metadata> {
  const [t, seo] = await Promise.all([
    getDictionary("auth"),
    getDictionary("seo"),
  ]);
  return buildMetadata({
    path: "/login",
    title: t.loginTitle,
    description: seo.siteDescription,
    noindex: true,
  });
}

export default function LoginPage({ searchParams }: PageProps<"/login">) {
  return <LoginView searchParams={searchParams} />;
}
