import type { ReactNode } from "react";

export type SimplePageProps = {
  title: string;
  children: ReactNode;
};

export type JumpLinksProps = {
  /** Name of the navigation, also shown as its heading. */
  label: string;
  items: readonly { id: string; label: string }[];
};
