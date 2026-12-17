import type {
  ComponentProps,
  ComponentPropsWithoutRef,
  ReactNode,
} from "react";

import type {
  RADIO_GROUP_VARIANTS,
  STEPPER_VARIANTS,
  SWATCH_VARIANTS,
} from "@/constants/ui/variants";

type NativeCheck = Omit<ComponentPropsWithoutRef<"input">, "type" | "size">;

// Includes `ref` (React 19 prop) so react-hook-form register() can attach (CheckboxField).
export type CheckboxProps = Omit<ComponentProps<"input">, "type" | "size"> & {
  /** May hold links (register terms, D-141). */
  label: ReactNode;
  description?: string;
  error?: string;
};

export type SwitchProps = NativeCheck & {
  label: string;
  description?: string;
};

export type RadioProps = NativeCheck & {
  label: string;
  description?: string;
  variant?: RadioGroupVariant;
};

export type RadioGroupVariant = (typeof RADIO_GROUP_VARIANTS)[number];

export type RadioOption = {
  value: string;
  label: string;
  description?: string;
  disabled?: boolean;
};

export type RadioGroupProps = {
  name: string;
  legend: string;
  options: readonly RadioOption[];
  value?: string;
  onChange?: (value: string) => void;
  variant?: RadioGroupVariant;
  error?: string;
  hideLegend?: boolean;
  className?: string;
};

export type SwatchVariant = (typeof SWATCH_VARIANTS)[number];

export type SwatchProps = Omit<NativeCheck, "type" | "children"> & {
  variant?: SwatchVariant;
  label: string;
  /** Hex colour from catalog data, drawn with an SVG fill (colour variant). */
  colour?: `#${string}`;
  /** Sold out stays selectable (for "Notify me", D-170) and is marked (D-033). */
  soldOut?: boolean;
  soldOutLabel?: string;
};

export type StepperVariant = (typeof STEPPER_VARIANTS)[number];

export type QuantityStepperProps = {
  value: number;
  min?: number;
  max: number;
  onChange: (value: number) => void;
  disabled?: boolean;
  variant?: StepperVariant;
  /** Translated words: field name, decrease, increase. */
  labels: { quantity: string; decrease: string; increase: string };
  className?: string;
};

export type ChoiceTextProps = {
  label: ReactNode;
  labelId: string;
  description?: string;
  descriptionId?: string;
};

export type SwatchColourProps = {
  colour?: `#${string}`;
  soldOut: boolean;
};
