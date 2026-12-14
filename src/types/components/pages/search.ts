import type { Locale } from "@/types/i18n/locale";
import type { RawSearchParams } from "@/types/params/listing";

export type SearchViewProps = {
  locale: Locale;
  searchParams: Promise<RawSearchParams>;
};
