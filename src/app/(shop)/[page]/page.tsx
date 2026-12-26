import type { Metadata } from "next";
import { Suspense } from "react";

import { ContentView } from "@/components/pages/content";
import { Skeleton } from "@/components/ui/skeleton";
import { CONTENT_PAGE_SLUGS } from "@/constants/content/content-pages";
import { isContentPage } from "@/lib/content/is-content-page";
import { buildMetadata } from "@/lib/seo/build-metadata";
import { ownPageSeo } from "@/lib/seo/page-seo/own-page-seo";
import { pageSeo } from "@/lib/seo/page-seo/page-seo";

// The seven content pages are prerendered; pages staff add are made on their first visit; any other
// single segment shows our 404 page.
export function generateStaticParams() {
  return CONTENT_PAGE_SLUGS.map((page) => ({ page }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[page]">): Promise<Metadata> {
  const { page } = await params;
  // Staff text where saved (L4, D-278); a page staff added has its own.
  const seo = await (isContentPage(page) ? pageSeo(page) : ownPageSeo(page));
  return seo ? buildMetadata(seo) : {};
}

// The address is read inside Suspense so a page staff added gets the prebuilt frame at once, like a
// new product. The seven known pages are whole in the HTML.
export default function ContentPage({ params }: PageProps<"/[page]">) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto w-full max-w-page px-gutter py-section">
          <Skeleton className="h-96 max-w-3xl" />
        </div>
      }
    >
      {params.then(({ page }) => (
        <ContentView slug={page} />
      ))}
    </Suspense>
  );
}
