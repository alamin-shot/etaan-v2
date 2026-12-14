import { notFound } from "next/navigation";

import type { Metadata } from "next";
import {
  PreviewSection,
  PreviewShell,
  previewSections,
} from "@/components/pages/dev-ui";
import { PREVIEW_COPY } from "@/constants/dev-ui/preview-copy";
import { isLocale } from "@/lib/i18n/is-locale";

// Dev-only (D-193): never indexed; the proxy also returns a real 404 in production.
export const metadata: Metadata = {
  title: "UI preview",
  robots: { index: false, follow: false },
};

export default async function DevUiPage({
  params,
}: PageProps<"/[locale]/dev/ui">) {
  if (process.env.NODE_ENV === "production") notFound();
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const copy = PREVIEW_COPY[locale];

  return (
    <PreviewShell locale={locale} copy={copy}>
      {previewSections({ copy, locale }).map((section) => (
        <PreviewSection
          key={section.id}
          id={section.id}
          title={section.title}
          copy={copy}
        >
          {section.content}
        </PreviewSection>
      ))}
    </PreviewShell>
  );
}
