import type { Metadata } from "next";
import { TrackView } from "@/components/pages/track";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { buildMetadata } from "@/lib/seo/build-metadata";

// Order tracking is never indexed (§3.7 exempt list).
export async function generateMetadata(): Promise<Metadata> {
  const [t, seo] = await Promise.all([
    getDictionary("orders"),
    getDictionary("seo"),
  ]);
  return buildMetadata({
    path: "/track",
    title: t.trackTitle,
    description: seo.siteDescription,
    noindex: true,
  });
}

export default function TrackPage() {
  return <TrackView />;
}
