import type { SizeGuide } from "@/types/api/catalog";

export type SelectedSizeApi = {
  selected?: SizeGuide["sizes"][number];
  select: (code: string) => void;
};
