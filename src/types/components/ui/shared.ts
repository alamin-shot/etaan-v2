import type { ReactNode } from "react";

import type { SIZES } from "@/constants/ui/variants";

export type Size = (typeof SIZES)[number];

export type ChildrenProps = { children: ReactNode };
