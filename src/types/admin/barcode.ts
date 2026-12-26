/** Bars in modules (the narrowest line is 1), and how wide all of it is. */
export type BarcodeShape = {
  bars: { x: number; width: number }[];
  width: number;
};

export type BarcodeProps = { text: string; className?: string };
