export type BuildMetadataInput = {
  /** Path starting with "/" ("" for the home page), without query params (D-043). */
  path: string;
  /** Page title; the layout template adds " | Brand". Omit for the default title. */
  title?: string;
  description: string;
  /** Share image (product photo). */
  image?: { src: string; alt: string; width: number; height: number };
  /** Pages from the D-042 list: noindex, follow. */
  noindex?: boolean;
};
