import type { RawSearchParams } from "@/types/params/listing";

export type SearchViewProps = {
  searchParams: Promise<RawSearchParams>;
};
