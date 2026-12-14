export type RatingDisplayProps = {
  /** 0..max, shown to the nearest half star. */
  value: number;
  max?: number;
  /** Translated text read instead of the stars, e.g. "4.5 out of 5". */
  label: string;
  size?: 16 | 20;
  className?: string;
};

export type RatingInputProps = {
  name: string;
  /** Group name, e.g. "Your rating". */
  legend: string;
  value?: number;
  onChange: (value: number) => void;
  max?: number;
  /** e.g. (n) => `${n} stars` */
  starLabel: (n: number) => string;
  className?: string;
};

export type StarProps = { fill: "full" | "half" | "empty"; size: number };
