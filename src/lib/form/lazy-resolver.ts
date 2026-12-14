import type { FieldValues, Resolver } from "react-hook-form";

// Loads the validation code (Zod, about 25 KB) on the first check instead of with every page (§3.1).
// If it can't be loaded, the values go on unchecked: the server always validates again (§7.4).
export function lazyResolver<T extends FieldValues>(
  load: () => Promise<Resolver<T>>,
): Resolver<T> {
  return async (values, context, options) => {
    const resolver = await load().catch(() => null);
    return resolver
      ? resolver(values, context, options)
      : { values, errors: {} };
  };
}
