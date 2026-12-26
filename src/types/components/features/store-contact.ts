import type { StoreContactLines } from "@/types/content/store-contact";

export type StoreContactProps = {
  contact: StoreContactLines;
  names: Record<StoreContactLines["socials"][number]["id"], string>;
};
