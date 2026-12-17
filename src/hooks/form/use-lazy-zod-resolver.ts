"use client";

import { useMemo } from "react";
import type { FieldValues } from "react-hook-form";
import type { z } from "zod";

import { lazyResolver } from "@/lib/form/lazy-resolver";

// A Zod resolver whose code (Zod + the schema) loads on the first check, not with the page (§3.1).
// `load` is a module-level loader (stable); `messages` are the texts the schema is built with.
export function useLazyZodResolver<T extends FieldValues, M>(
  load: (messages: M) => Promise<z.ZodType<T, T>>,
  messages: M,
) {
  return useMemo(
    () =>
      lazyResolver<T>(async () => {
        const [{ zodResolver }, schema] = await Promise.all([
          import("@hookform/resolvers/zod"),
          load(messages),
        ]);
        return zodResolver(schema);
      }),
    [load, messages],
  );
}
