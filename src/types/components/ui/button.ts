import type { ComponentPropsWithoutRef, ReactNode, Ref } from "react";

import type { Route } from "next";
import type { BUTTON_VARIANTS } from "@/constants/ui/variants";
import type { Size } from "@/types/components/ui/shared";

export type ButtonVariant = (typeof BUTTON_VARIANTS)[number];

type ButtonBaseProps = {
  variant?: ButtonVariant;
  size?: Size;
  fullWidth?: boolean;
  iconLeft?: ReactNode;
  iconRight?: ReactNode;
  className?: string;
  children: ReactNode;
};

export type ButtonAsButtonProps = ButtonBaseProps &
  Omit<ComponentPropsWithoutRef<"button">, "children" | "className"> & {
    ref?: Ref<HTMLButtonElement>;
    href?: undefined;
    loading?: boolean;
    /** Screen-reader text while loading; pass the translated word. */
    loadingLabel?: string;
  };

export type ButtonAsLinkProps<T extends string = string> = ButtonBaseProps &
  Omit<ComponentPropsWithoutRef<"a">, "children" | "className" | "href"> & {
    href: Route<T>;
    /** false: the page is not fetched until it is opened. */
    prefetch?: false;
  };

// Generic so typed routes check dynamic paths such as /c/men (next typedRoutes).
export type ButtonProps<T extends string = string> =
  ButtonAsButtonProps | ButtonAsLinkProps<T>;

export type ButtonContentProps = Pick<
  ButtonBaseProps,
  "iconLeft" | "iconRight" | "children"
> & {
  loading?: boolean;
  loadingLabel?: string;
};

type IconButtonBaseProps = {
  /** Required accessible name (the button shows only an icon). */
  label: string;
  icon: ReactNode;
  variant?: ButtonVariant;
  size?: Size;
  className?: string;
};

export type IconButtonAsButtonProps = IconButtonBaseProps &
  Omit<
    ComponentPropsWithoutRef<"button">,
    "children" | "className" | "aria-label"
  > & { href?: undefined };

export type IconButtonAsLinkProps<T extends string = string> =
  IconButtonBaseProps &
    Omit<
      ComponentPropsWithoutRef<"a">,
      "children" | "className" | "aria-label" | "href"
    > & {
      href: Route<T>;
      /** false: the page is not fetched until it is opened. */
      prefetch?: false;
    };

// With `href` the icon button is a Next.js Link (header account / bag icons).
export type IconButtonProps<T extends string = string> =
  IconButtonAsButtonProps | IconButtonAsLinkProps<T>;

export type ButtonClassOptions = {
  variant: ButtonVariant;
  size: Size;
  fullWidth: boolean;
  className?: string;
};
