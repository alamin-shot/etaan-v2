"use client";

import dynamic from "next/dynamic";
import Link from "next/link";

import { Icon } from "@/components/ui/icon";
import { IconButton } from "@/components/ui/icon-button";
import { useSearchLauncher } from "@/hooks/search/use-search-launcher";
import { searchUrl } from "@/lib/params/search/search-url";
import type { SearchLauncherProps } from "@/types/components/features/search";

const SearchDialog = dynamic(
  () =>
    import("@/components/features/search/SearchDialog").then(
      (module) => module.SearchDialog,
    ),
  { ssr: false },
);

// Header search: a field-look link from lg, an icon below (only one is displayed). The dialog's code
// loads on the first click.
export function SearchLauncher({ entry, ...dialog }: SearchLauncherProps) {
  const { open, opened, onLinkClick } = useSearchLauncher();
  const href = searchUrl(dialog.locale);
  return (
    <>
      <Link
        href={href}
        prefetch={false}
        aria-label={entry.label}
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={onLinkClick}
        className="hidden h-10 w-56 items-center gap-2 border border-border px-3 text-sm text-fg-muted transition-colors hover:border-border-strong lg:flex"
      >
        <Icon name="search" size={16} />
        <span aria-hidden="true">{entry.placeholder}</span>
      </Link>
      <IconButton
        href={href}
        prefetch={false}
        label={entry.label}
        icon={<Icon name="search" />}
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={onLinkClick}
        className="lg:hidden"
      />
      {opened ? <SearchDialog {...dialog} /> : null}
    </>
  );
}
