"use client";

import type { Route } from "next";
import { useRouter } from "next/navigation";

// Leave a page that no longer exists (a deleted item): "back" must not return to it.
export function useGoTo<T extends string>(href: Route<T>) {
  const router = useRouter();
  return () => router.replace(href);
}
