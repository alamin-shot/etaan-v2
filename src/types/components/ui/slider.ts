type SliderBase = {
  label: string;
  min: number;
  max: number;
  step?: number;
  /** Turns a value into display text, e.g. formatMoney for the price filter. */
  formatValue?: (value: number) => string;
  disabled?: boolean;
  className?: string;
};

export type SliderProps = SliderBase & {
  value: number;
  onChange: (value: number) => void;
};

export type RangeSliderProps = SliderBase & {
  value: readonly [number, number];
  onChange: (value: [number, number]) => void;
  /** Translated names for the two thumbs, e.g. "Minimum price", "Maximum price". */
  thumbLabels: { min: string; max: string };
};
