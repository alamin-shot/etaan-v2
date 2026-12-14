import { ErrorRetryDemo } from "@/components/pages/dev-ui/demos";
import { PreviewRow } from "@/components/pages/dev-ui/PreviewRow";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import type { PreviewMoreProps } from "@/types/components/pages/dev-ui";

// ThemeToggle changes the whole page theme (the panels keep their fixed theme).
export function ThemeTogglePreview({ more, locale }: PreviewMoreProps) {
  const labels = {
    toDark: more.toDark,
    toLight: more.toLight,
    row: more.themeRow,
  };
  return (
    <>
      <PreviewRow label='variant="icon"'>
        <ThemeToggle labels={labels} />
      </PreviewRow>
      <PreviewRow label='variant="row"'>
        <ThemeToggle variant="row" labels={labels} className="w-64" />
      </PreviewRow>
      <PreviewRow label='ErrorView variant="section"'>
        <ErrorRetryDemo more={more} locale={locale} />
      </PreviewRow>
    </>
  );
}
