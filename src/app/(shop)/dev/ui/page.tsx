import { notFound } from "next/navigation";

import type { Metadata } from "next";
import {
  PreviewSection,
  PreviewShell,
  previewSections,
} from "@/components/pages/dev-ui";
import { PREVIEW_COPY_EN as copy } from "@/constants/dev-ui/preview-copy-en";

// Dev-only (D-193): never indexed; the proxy also returns a real 404 in production.
export const metadata: Metadata = {
  title: "UI preview",
  robots: { index: false, follow: false },
};

export default function DevUiPage() {
  if (process.env.NODE_ENV === "production") notFound();

  return (
    <PreviewShell copy={copy}>
      {previewSections({ copy }).map((section) => (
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
