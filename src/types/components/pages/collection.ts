import type { RawSearchParams } from "@/types/params/listing";

export type CollectionViewProps = {
  id: string;
  searchParams: Promise<RawSearchParams>;
};
