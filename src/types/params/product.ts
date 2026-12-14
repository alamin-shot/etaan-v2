export type VariantSelection = {
  colour: string;
  /** undefined = no size chosen yet. */
  size?: string;
};

export type VariantOptions = {
  colours: readonly { code: string }[];
  sizes: readonly { code: string }[];
};
