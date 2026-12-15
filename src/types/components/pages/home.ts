export type CountdownLabels = {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
  ended: string;
};

export type FlashSaleCountdownProps = {
  endsAt: string;
  labels: CountdownLabels;
};

export type CountdownUnitProps = {
  /** null until the server time is known: shows "--" in the same box. */
  value: number | null;
  label: string;
  className?: string;
};
