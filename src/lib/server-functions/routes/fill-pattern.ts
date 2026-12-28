import type { RouteParams } from "@/types/server-functions/server-call";

const ID = /^[a-zA-Z0-9_-]{1,120}$/;

// "/discounts/:id" with its ids; null when one of them can't exist.
export const fillPattern = (pattern: string, params: RouteParams) =>
  Object.values(params).every((id) => ID.test(id))
    ? pattern.replace(/:(\w+)/g, (_, name) => params[name] ?? "")
    : null;
